export default {
  miniProgram: {
    invalidPage: 'The destination must be a page path in the current mini program.',
    sdkUnavailable: 'The WeChat mini program SDK is unavailable. Please try again.',
    environmentTimeout: 'The WeChat bridge is not ready. Reopen this page in the mini program.',
    environmentFailed: 'Mini program environment check failed: {detail}',
    notInMiniProgram: 'This page is not running in a WeChat mini program web-view.',
    navigateTimeout: 'No response from mini program navigation. Check the console logs.',
    navigateFailed: 'Mini program navigation failed: {detail}',
  },
  poiShare: {
    share: 'Share',
    failed: 'Sharing failed. Please try again.',
  },
  startup: {
    locateNavigateError: 'Failed to load location/navigation settings. Check your connection or contact the administrator.',
    locateNavigateInvalid: 'Invalid location/navigation setting type: {field}',
    signInvalid: "Invalid sign. Please verify the project sign or contact your administrator.",
    loadError: "Unable to load the project. Check your connection or contact your administrator.",
  },
	//
	home: {
		empty: "No matching places",
		hospitalSearch: "Search clinics, departments, facilities",
		arrival: "Get here",
		smartVisit: "Smart visit",
		indoor: "Hospital map",
		departments: "Departments",
		floors: "Floors",
		retry: "Retry",
		loadError: "Failed to load",
		more: "Load more",
		title: "Home",
		searchPlaceholder: "Find departments, clinics and facilities",
		functions: "Common Functions",
		facilities: "Service Facilities",
		mapNavigation: "Map Navigation",
		loading: "Loading…",
		bannerError: "Unable to load banners",
		facilitiesError: "Unable to load service facilities",
	},
	map: {
		poiDetailLoadError: "Could not load point information. Please try again.",
		collection: "My Collection",
		history: "History",
		clearHistory: "Clear history",
		setEnd: "Set as destination",
		recommendError: "Unable to load recommendations",

		search: "Search",
		searchFailed: "Search failed. Please try again.",
		title: "Map",
	}
}
