<div class="ds-toast-stack" x-data="dsToasts()" x-on:notify.window="add($event.detail)">
    <template x-for="notice in notices" x-bind:key="notice.id">
        <div class="ds-toast" x-bind:class="'ds-toast-' + notice.tone" x-bind:role="notice.tone === 'error' ? 'alert' : 'status'">
            <span x-text="notice.message"></span><button type="button" aria-label="Dismiss notification" x-on:click="dismiss(notice.id)">×</button>
        </div>
    </template>
</div>
