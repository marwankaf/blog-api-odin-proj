import { Editor } from '@tinymce/tinymce-react';
import "tinymce/tinymce";
import "tinymce/models/dom";
import "tinymce/themes/silver";
import "tinymce/icons/default";
import "tinymce/skins/ui/oxide/skin";
import "tinymce/skins/ui/oxide/content";
import "tinymce/skins/content/default/content";
import "tinymce/plugins/lists";
import "tinymce/plugins/link";

export default function TextEditor({ value, onChange }){
    return(
        <Editor
            licenseKey="gpl"
            value={value}
            onEditorChange={onChange}
            init={{
                height: 400,
                menubar: false,
                plugins: "lists link",
                toolbar: "undo redo | blocks | bold italic | bullist numlist | link",
            }}
    />
    );
}