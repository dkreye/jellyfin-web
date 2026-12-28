import escapeHtml from 'escape-html';

import alert from '../alert';
import dialogHelper from '../dialogHelper/dialogHelper';
import layoutManager from '../layoutManager';
import loading from '../loading/loading';
import toast from '../toast/toast';
import globalize from '../../lib/globalize';
import { getErrorMessage } from '../../utils/errorMessage';
import { ServerConnections } from 'lib/jellyfin-apiclient';

import '../../elements/emby-button/emby-button';
import '../../elements/emby-button/paper-icon-button-light';
import '../../elements/emby-checkbox/emby-checkbox';
import 'material-design-icons-iconfont';
import '../formdialog.scss';

function getHtml(items) {
    const title = items.length === 1 ? items[0].Name : globalize.translate('ItemCount', items.length);
    // The images of a collection are never next to media
    const imagesClass = items.every(item => item.Type === 'BoxSet') ? 'checkboxContainer hide' : 'checkboxContainer checkboxContainer-withDescription';

    return `<div class="formDialogHeader">
<button is="paper-icon-button-light" class="btnCancel autoSize" tabindex="-1" title="${globalize.translate('ButtonBack')}"><span class="material-icons arrow_back" aria-hidden="true"></span></button>
<h3 class="formDialogHeaderTitle">${globalize.translate('Unmatch')}</h3>
</div>
<div class="formDialogContent smoothScrollY" style="padding-top:2em;">
<div class="dialogContentInner dialog-content-centered">
<form style="margin:auto;">
<h3 style="margin-top:0;">${escapeHtml(title)}</h3>
<p>${globalize.translate('UnmatchHelp')}</p>
<div class="${imagesClass}">
<label>
<input type="checkbox" is="emby-checkbox" class="chkRemoveLocalImages" />
<span>${globalize.translate('LabelUnmatchRemoveLocalImages')}</span>
</label>
<div class="fieldDescription checkboxFieldDescription">${globalize.translate('LabelUnmatchRemoveLocalImagesHelp')}</div>
</div>
<div class="formDialogFooter">
<button is="emby-button" type="submit" class="raised btnSubmit block formDialogFooterItem button-submit">${globalize.translate('Unmatch')}</button>
</div>
</form>
</div>
</div>`;
}

/**
 * Removes the match of items, one after the other, as each one may need data of the online databases.
 * @returns {Promise<unknown[]>} The errors of the items that failed.
 */
async function unmatch(apiClient, items, removeLocalImages) {
    const errors = [];
    for (const item of items) {
        try {
            await apiClient.ajax({
                type: 'POST',
                url: apiClient.getUrl(`Items/${item.Id}/Unmatch`, { removeLocalImages })
            });
        } catch (err) {
            console.error('[unmatchDialog] failed to remove the match of', item.Id, err);
            errors.push(err);
        }
    }

    return errors;
}

/**
 * Asks whether to remove the match of items with online databases, and does so.
 * @param {import('@jellyfin/sdk/lib/generated-client/models/base-item-dto').BaseItemDto[]} items The items. The name is only needed for a single one.
 * @param {string} serverId The id of the server.
 * @returns {Promise<boolean>} Whether any item was changed.
 */
export function showUnmatchDialog(items, serverId) {
    const dlg = dialogHelper.createDialog({
        removeOnClose: true,
        scrollY: false,
        size: layoutManager.tv ? 'fullscreen' : 'small'
    });
    dlg.classList.add('formDialog');
    dlg.innerHTML = getHtml(items);

    let isChanged = false;

    dlg.querySelector('.btnCancel').addEventListener('click', () => {
        dialogHelper.close(dlg);
    });

    dlg.querySelector('form').addEventListener('submit', e => {
        e.preventDefault();
        dlg.querySelector('.btnSubmit').disabled = true;
        loading.show();

        const removeLocalImages = dlg.querySelector('.chkRemoveLocalImages').checked;
        unmatch(ServerConnections.getApiClient(serverId), items, removeLocalImages).then(async errors => {
            isChanged ||= errors.length < items.length;
            loading.hide();
            if (!errors.length) {
                toast(globalize.translate('UnmatchSuccess'));
                dialogHelper.close(dlg);
                return;
            }

            dlg.querySelector('.btnSubmit').disabled = false;
            const reason = await getErrorMessage(errors[0]);
            alert(items.length === 1 ? reason : `${globalize.translate('UnmatchFailed', errors.length, items.length)}: ${reason}`);
        });
    });

    return dialogHelper.open(dlg).then(() => isChanged);
}
