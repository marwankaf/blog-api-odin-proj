import { Editor } from "@tinymce/tinymce-react";
import "tinymce/tinymce";
import "tinymce/models/dom";
import "tinymce/themes/silver";
import "tinymce/icons/default";
import "tinymce/skins/ui/oxide/skin";
import "tinymce/skins/ui/oxide/content.inline";
import "tinymce/plugins/lists";
import "tinymce/plugins/link";
import "tinymce/plugins/quickbars";

export default function TextEditor({ value, onChange, onReady }) {
  return (
    <div className="post-text">
      <Editor
        licenseKey="gpl"
        inline
        value={value}
        onEditorChange={onChange}
        onInit={(evt, editor) => onReady(editor.getContent())}
        init={{
          menubar: false,
          toolbar: false,
          plugins: "lists link quickbars",
          quickbars_selection_toolbar: "bold italic h2 blockquote quicklink",
          quickbars_insert_toolbar: "list-bullets list-numbers heading",
          content_css: false,
          setup: (editor) => {
            editor.ui.registry.addButton("list-bullets", {
              text: "• List",
              onAction: () => editor.execCommand("InsertUnorderedList"),
            });
            editor.ui.registry.addButton("list-numbers", {
              text: "1. List",
              onAction: () => editor.execCommand("InsertOrderedList"),
            });
            editor.ui.registry.addButton("heading", {
              text: "Heading",
              onAction: () => editor.execCommand("FormatBlock", false, "h2"),
            });
          },
        }}
      />
    </div>
  );
}