import { useBlockProps } from '@wordpress/block-editor';

/**
 * The edit function for the Team Member Card block.
 *
 * This is what the editor renders inside the Gutenberg editor canvas.
 * Use block attributes (defined in block.json) to make fields editable.
 *
 * Useful imports to consider:
 *   import { RichText, MediaUpload, MediaUploadCheck, ColorPalette, InspectorControls } from '@wordpress/block-editor';
 *   import { PanelBody, Button } from '@wordpress/components';
 *
 * @param {Object} props            Block props supplied by Gutenberg.
 * @param {Object} props.attributes Current attribute values.
 * @param {Function} props.setAttributes Callback to update attributes.
 * @return {JSX.Element} The editor UI for this block.
 */
export default function Edit( { attributes, setAttributes } ) {
	const blockProps = useBlockProps();

	// TODO: Implement the editor UI for the Team Member Card block.

	return (
		<div { ...blockProps }>
			<p>Team Member Card — editor placeholder</p>
		</div>
	);
}
