
// Import any needed modules.
var ADDON_ID = "PrintingToolsNG@cleidigh.kokkini.net";

var { ExtensionParent } = ChromeUtils.importESModule("resource://gre/modules/ExtensionParent.sys.mjs");

// Get our extension object.
let extension2 = ExtensionParent.GlobalManager.getExtension(ADDON_ID);

// Load notifyTools into a custom namespace, to prevent clashes with other add-ons.
window.ptngAddon = {};
Services.scriptloader.loadSubScript("chrome://printingtoolsng/content/notifyTools.js", window.ptngAddon, "UTF-8");


function onLoad() {

	// console.debug('messageWindow ol');
	window.printingtoolsng = {};
	window.printingtoolsng.extension = WL.extension;

	Services.scriptloader.loadSubScript("chrome://printingtoolsng/content/printingtoolsng-overlay.js", window);
	Services.scriptloader.loadSubScript("chrome://printingtoolsng/content/printingtoolsng-pengine.js", window);
	Services.scriptloader.loadSubScript("chrome://printingtoolsng/content/UIlisteners.js", window);

	WL.injectElements(`
<keyset id="mailKeys">
	<key replaceattributes="key_print" command="" oncommand="printingtools.cmd_printng();"/>
	<key insertafter="key_print" key="P" modifiers ="control, shift" command="" oncommand="openPTdialog(false);"/>
</keyset>
`, ["chrome://printingtoolsng/locale/printingtoolsng.dtd"]);



WL.injectElements(`
<menupopup id="menu_FilePopup">
	<menuitem id="ptng-options-filemenu" insertafter="printMenuItem" accesskey="G" label="__MSG_ptngOptions.label__" oncommand="openPTdialog(false)" acceltext="Ctrl+Shift+P"/>
</menupopup>
`, []);

	WL.injectElements(`
<menupopup id="menu_FilePopup">
	<menuitem insertafter="printMenuItem" label= "__MSG_print.label__ NG…"  oncommand="printingtools.cmd_printng()" command="" acceltext="Ctrl+P"/>
</menupopup>`, []);


	WL.injectElements(`
<menupopup id="mailContext">
	<menuitem replaceattributes="mailContext-print" label="&printCmd.label; (NG)" oncommand="printingtools.cmd_printng()" command=""  />
</menupopup>
`, ["chrome://printingtoolsng/locale/printingtoolsng.dtd", "chrome://messenger/locale/messenger.dtd"]);

}

// Capture Control-P print shortcut
let mk = document.getElementById("key_print");
mk.removeAttribute("oncommand")
mk.setAttribute("oncommand", "printingtools.cmd_printng()")

let printEntry = document.getElementById("printMenuItem");
printEntry.removeAttribute("key");
printEntry.removeAttribute("acceltext");

function onUnload(shutdown) {
	// Restore Control-P print shortcut
	let mk = document.getElementById("key_print");
	mk.removeAttribute("oncommand");
	mk.setAttribute("oncommand", "goDoCommand('cmd_print')");

}
