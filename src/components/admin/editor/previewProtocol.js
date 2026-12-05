// postMessage contract between the page editor and the live-preview frame
// (/admin/preview/<slug>). Both sides check event.origin === location.origin.
//
// editor → frame  { type: "rz-preview", slug, content, site }
//   content: the page content being edited (for slug "site": the site settings)
//   site:    the edited site settings when slug is "site", otherwise undefined
//            (the frame keeps the site settings it loaded on the server)
// frame → editor  { type: "rz-preview-ready", slug }   once the frame mounts
export const PREVIEW_MESSAGE = "rz-preview";
export const PREVIEW_READY_MESSAGE = "rz-preview-ready";
