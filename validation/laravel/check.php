<?php

declare(strict_types=1);

use Illuminate\Foundation\Application;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\Blade;

require __DIR__.'/vendor/autoload.php';

$storage = __DIR__.'/storage';
if (!is_dir(__DIR__.'/app')) {
    mkdir(__DIR__.'/app', 0777, true);
}
if (!is_dir(__DIR__.'/bootstrap/cache')) {
    mkdir(__DIR__.'/bootstrap/cache', 0777, true);
}
foreach (['framework/views', 'framework/cache', 'framework/sessions', 'logs', 'views/livewire'] as $directory) {
    if (!is_dir($storage.'/'.$directory)) {
        mkdir($storage.'/'.$directory, 0777, true);
    }
}

$app = Application::configure(basePath: __DIR__)->withExceptions()->create();
$app->useStoragePath($storage);
$app->make(Kernel::class)->bootstrap();
set_exception_handler(static function (Throwable $error): void {
    fwrite(STDERR, (string) $error.PHP_EOL);
    exit(1);
});
$app['config']->set('view.compiled', $storage.'/framework/views');
$app['config']->set('view.paths', [$storage.'/views']);
$app['config']->set('session.driver', 'array');
$app['config']->set('app.key', 'base64:'.base64_encode(str_repeat('v', 32)));
$app->register(Livewire\LivewireServiceProvider::class);
$app->register(Inertia\ServiceProvider::class);

$library = dirname(__DIR__, 2);
Blade::anonymousComponentPath($library.'/blade');
$app['session']->driver()->start();

$data = [
    'workspace' => 'Northstar team',
    'navigation' => [['label' => 'Overview', 'href' => '/dashboard', 'active' => true]],
    'account' => ['name' => 'Alex Morgan', 'role' => 'Workspace admin', 'initials' => 'AM',
        'items' => [['key' => 'logout', 'label' => 'Log out', 'danger' => true]]],
    'searchItems' => [['id' => 'overview', 'label' => 'Overview', 'href' => '/dashboard']],
    'metrics' => [['label' => 'Projects', 'value' => 12, 'sparkline' => [1, 3, 2]]],
    'insights' => [['id' => 'review', 'title' => 'Review project', 'tone' => 'warning']],
    'logoutUrl' => '/logout',
];

$html = Blade::render(file_get_contents($library.'/examples/blade/dashboard.blade.php'), $data);
foreach (['Workspace overview', 'ds-dashboard-metric', 'ds-search-palette', 'Review project', 'name="_token"'] as $expected) {
    if (!str_contains($html, $expected)) {
        throw new RuntimeException('Missing rendered output: '.$expected);
    }
}
echo "PASS Blade dashboard, search, account and CSRF rendering\n";

copy($library.'/examples/livewire/workspace-overview.blade.php', $storage.'/views/livewire/workspace-overview.blade.php');
$component = require $library.'/examples/livewire/WorkspaceOverview.php';
// The class file declares the component. Render its view with each supported period.
foreach (['week' => 4, 'month' => 16, 'quarter' => 42, 'invalid' => 16] as $period => $expected) {
    $overview = new App\Livewire\WorkspaceOverview();
    $overview->period = $period;
    $view = $overview->render()->render();
    if (!str_contains($view, '>'.$expected.'</strong>')) {
        throw new RuntimeException('Unexpected Livewire view for '.$period);
    }
}
echo "PASS Livewire component view for supported and invalid periods\n";

$count = 0;
$failures = [];
foreach (glob($library.'/blade/*.blade.php') as $file) {
    $compiled = app('blade.compiler')->compileString(file_get_contents($file));
    $target = $storage.'/framework/views/lint.php';
    file_put_contents($target, $compiled);
    $output = [];
    exec(escapeshellarg(PHP_BINARY).' -l '.escapeshellarg($target).' 2>&1', $output, $status);
    if ($status !== 0 || str_contains($compiled, '<?php(')) {
        $failures[] = basename($file).': '.implode("\n", $output);
    }
    $count++;
}
if ($failures) {
    throw new RuntimeException(implode("\n", $failures));
}
echo "PASS compiled PHP syntax for {$count} Blade components\n";

$request = Illuminate\Http\Request::create('/dashboard', 'GET', server: ['HTTP_X_INERTIA' => 'true']);
$app->instance('request', $request);
$response = Inertia\Inertia::render('DashboardPage', $data)->toResponse($request);
$page = json_decode($response->getContent(), true, flags: JSON_THROW_ON_ERROR);
if (($page['component'] ?? null) !== 'DashboardPage' || ($page['props']['workspace'] ?? null) !== $data['workspace']) {
    throw new RuntimeException('Unexpected Inertia response');
}
echo "PASS Inertia dashboard response\n";

Livewire\Livewire::component('workspace-overview', App\Livewire\WorkspaceOverview::class);
$mounted = Livewire\Livewire::mount('workspace-overview');
if (!str_contains($mounted, 'wire:snapshot') || !str_contains($mounted, 'Completed projects')) {
    throw new RuntimeException('Unexpected Livewire mount output');
}
echo "PASS Livewire component mount and snapshot\n";
