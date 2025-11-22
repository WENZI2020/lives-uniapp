# uni-upgrade-center - App

### Overview

> Unified management of App publishing and upgrades for App installation packages and wgt resource packages on `Android` and `iOS` platforms.

> This plugin is for the frontend update check in the upgrade center. For the backend Admin management system, please visit [uni-upgrade-center](https://ext.dcloud.net.cn/plugin?id=4470).

### Frontend Update Check Plugin Based on uni-upgrade-center
- One-click update check for unified full package and wgt resource package updates
- Attractive, practical, customizable, and extensible frontend update popup dialog

## Installation Guide

0. Depends on the database `opendb-app-versions`. If this database does not exist, create it in your cloud service space.

1. Use `HBuilderX 3.1.0+`, as it requires `uni_modules`.

3. Open this plugin page in the plugin marketplace, click `Import Plugin via HBuilderX` on the right, select the target project, and confirm.

5. Locate `/uni_modules/uni-upgrade-center-app/uniCloud/cloudfunctions/check-version`, right-click and upload/deploy.

6. Add the page path in `pages.json`. **Note: Do not set this as the first item in pages.json.**
```json
"pages": [
		// ... other page configurations
		{
			"path": "uni_modules/uni-upgrade-center-app/pages/upgrade-popup",
			"style": {
				"disableScroll": true,
				"app-plus": {
					"backgroundColorTop": "transparent",
					"background": "transparent",
					"titleNView": false,
					"scrollIndicator": false,
					"popGesture": "none",
					"animationType": "fade-in",
					"animationDuration": 200
				}
			}
		}
]
```

7. Import `@/uni_modules/uni-upgrade-center-app/utils/check-update` wherever needed and invoke it.

8. You may customize the update popup dialog yourself, or use `uni.showModal`, or adopt existing popup styles. If UI requirements are not met, replace the resource files accordingly. Examples are provided in `utils/check-update.js`.

9. Before packaging for wgt updates, ensure the version in `manifest.json` is incremented to a higher value.

### Update Download & Installation `check-update.js`

*This function is located in the utils directory*

1. If it's a silent update, the update popup will not appear; the package will be downloaded and installed in the background, taking effect on the next app launch.

2. For iOS, it will directly open the App Store link.

3. In all other cases, the result returned by `check-version` will be saved in localStorage, and the app will navigate to `upgrade-popup.vue` to display the update popup.

### Check Update Function `check-version`

*This function is located in the uniCloud/cloudfunctions directory*

1. To use the update check, pass three parameters: `appid`, `appVersion`, and `wgtVersion`.

2. `appid` can be obtained via `plus.runtime.appid`. *Note: On physical devices, this value is fixed as "HBuilder"; during debugging, use local cloud function debugging.*

3. `appVersion` can be obtained via `plus.runtime.version`.

4. `wgtVersion` can be obtained via `plus.runtime.getProperty(plus.runtime.appid, (wgtInfo) => { wgtInfo.version })`.

5. The `check-version` cloud function automatically detects the App platform internally.

**Tips**

1. The `check-version` cloud function includes an internal version comparison function (`compare`).
  - Use multi-segment version formats (e.g., `"3.0.0.0.0.1.0.1"`, `"3.0.0.0.0.1"`). If this format does not meet comparison requirements, modify accordingly.
  - If modified, also update the `compare` function in *pages/upgrade-popup.vue*.

## Project Code Description

### Update Popup
- `upgrade-popup.vue` - Application update:
  - For native installation packages, it directly redirects to install and overwrite.
  - During download, if the user exits, a prompt appears asking whether to cancel the download. For mandatory updates, only a message "Downloading, please wait" is shown; exit is not allowed.
  - If the user exits after download completes but before installation, the downloaded package is saved locally. The local file path and package version are stored in localStorage.

### Utility Tools utils
- `call-check-version`
  - Requests the cloud function `check-version` to retrieve version check results.
- `check-update`
  - Calls `call-check-version` and determines whether to display the update popup based on the result.

### Cloud Functions
- `check-version` - Check for application updates:
  - Verifies that required parameters (`appid`, `appVersion`, `wgtVersion`) are provided.
  - Retrieves all online release updates for the detected platform (platform info is read from context).
  - Selects the highest version among all online releases. If possible, prioritize checking for wgt online release updates.
  - Compares the version from the previous step with the passed `appVersion` and `wgtVersion`. An update is triggered only if both are strictly less than the new version, because a previous update might have been a wgt hot update; otherwise, return "no update available".
  - If the wgt package version in the database is greater than the passed `appVersion`, but does not satisfy `min_uni_version < appVersion`, then wgt update is skipped, and the app package version is checked instead.
  - Returns:

  |code|message|
  |:-:|:-:|
  |0|Your current version is already the latest; no update needed|
  |101|wgt update available|
  |102|Full package update available|
  |-101|No update available or check if appid is correctly filled|
  |-102|Please verify if parameters are correctly filled|