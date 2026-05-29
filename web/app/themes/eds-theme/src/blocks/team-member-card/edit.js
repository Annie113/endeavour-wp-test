import {
	ColorPalette,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import { Button, PanelBody, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const DEFAULT_BACKGROUND_COLOR = '#75d7ee';

const LINKEDIN_ICON_PATH =
	'M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.16 18.74H5.24V9.35h2.92v9.39ZM6.7 8.06a1.69 1.69 0 1 1 0-3.38 1.69 1.69 0 0 1 0 3.38Zm12.05 10.68h-2.92v-4.57c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.19-1.75 2.41v4.65H9.64V9.35h2.8v1.28h.04a3.07 3.07 0 0 1 2.76-1.52c2.95 0 3.5 1.94 3.5 4.47v5.16h.01Z';

const GITHUB_ICON_PATH =
	'M12 .5A12 12 0 0 0 8.2 23.89c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 6.3c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.93.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z';

function SocialIcon( { href, label, path } ) {
	return (
		<a href={ href || '#' } aria-label={ label }>
			<svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
				<path d={ path } />
			</svg>
		</a>
	);
}

/**
 * The edit function for the Team Member Card block.
 *
 * This is what the editor renders inside the Gutenberg editor canvas.
 * Use block attributes (defined in block.json) to make fields editable.
 *
 * @param {Object}   props               Block props supplied by Gutenberg.
 * @param {Object}   props.attributes    Current attribute values.
 * @param {Function} props.setAttributes Callback to update attributes.
 * @return {Element} The editor UI for this block.
 */
export default function Edit( { attributes, setAttributes } ) {
	const {
		name,
		jobTitle,
		bio,
		photoId,
		photoUrl,
		photoAlt,
		backgroundColor,
		linkedinUrl,
		githubUrl,
	} = attributes;
	const blockProps = useBlockProps( {
		className: 'team-member-card',
	} );

	const colours = [
		{ name: __( 'Bright blue', 'eds-theme' ), color: '#75d7ee' },
		{ name: __( 'Professional blue', 'eds-theme' ), color: '#e8f1fb' },
		{ name: __( 'Soft blue', 'eds-theme' ), color: '#f4f7fb' },
		{ name: __( 'Sage mist', 'eds-theme' ), color: '#eef3f0' },
		{ name: __( 'Soft green', 'eds-theme' ), color: '#eef8f1' },
		{ name: __( 'Soft pink', 'eds-theme' ), color: '#fff1f5' },
		{ name: __( 'Warm yellow', 'eds-theme' ), color: '#fff7df' },
		{ name: __( 'White', 'eds-theme' ), color: '#ffffff' },
	];

	const onSelectImage = ( image ) => {
		setAttributes( {
			photoId: image.id,
			photoUrl: image.url,
			photoAlt: image.alt || image.title || '',
		} );
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Card settings', 'eds-theme' ) }
					initialOpen={ true }
				>
					<div className="team-member-card-colour-control">
						<p>{ __( 'Image background colour', 'eds-theme' ) }</p>
						<ColorPalette
							colors={ colours }
							value={ backgroundColor }
							onChange={ ( value ) =>
								setAttributes( {
									backgroundColor:
										value || DEFAULT_BACKGROUND_COLOR,
								} )
							}
							disableCustomColors={ false }
						/>
					</div>
					<TextControl
						label={ __( 'LinkedIn URL', 'eds-theme' ) }
						value={ linkedinUrl }
						onChange={ ( value ) =>
							setAttributes( { linkedinUrl: value } )
						}
					/>
					<TextControl
						label={ __( 'GitHub URL', 'eds-theme' ) }
						value={ githubUrl }
						onChange={ ( value ) =>
							setAttributes( { githubUrl: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div
					className="team-member-card-media"
					style={ { backgroundColor } }
				>
					{ photoUrl ? (
						<img src={ photoUrl } alt={ photoAlt || '' } />
					) : (
						<div className="team-member-card-image-placeholder">
							{ __( 'Choose a photo', 'eds-theme' ) }
						</div>
					) }

					<MediaUploadCheck>
						<MediaUpload
							allowedTypes={ [ 'image' ] }
							value={ photoId }
							onSelect={ onSelectImage }
							render={ ( { open } ) => (
								<Button
									className="team-member-card-image-button"
									variant="secondary"
									onClick={ open }
								>
									{ photoUrl
										? __( 'Replace photo', 'eds-theme' )
										: __( 'Select photo', 'eds-theme' ) }
								</Button>
							) }
						/>
					</MediaUploadCheck>
				</div>

				<div className="team-member-card-content">
					<RichText
						tagName="h3"
						className="team-member-card-name"
						value={ name }
						allowedFormats={ [] }
						placeholder={ __( 'Name', 'eds-theme' ) }
						onChange={ ( value ) =>
							setAttributes( { name: value } )
						}
					/>
					<RichText
						tagName="p"
						className="team-member-card-job-title"
						value={ jobTitle }
						allowedFormats={ [] }
						placeholder={ __( 'Job title', 'eds-theme' ) }
						onChange={ ( value ) =>
							setAttributes( { jobTitle: value } )
						}
					/>
					{ bio && (
						<RichText
							tagName="p"
							className="team-member-card-bio"
							value={ bio }
							allowedFormats={ [] }
							placeholder={ __(
								'Short description about this person',
								'eds-theme'
							) }
							onChange={ ( value ) =>
								setAttributes( { bio: value } )
							}
						/>
					) }

					<div
						className="team-member-card-socials"
						aria-label={ __( 'Social links', 'eds-theme' ) }
					>
						<SocialIcon
							href={ linkedinUrl || '#' }
							label={ __( 'LinkedIn', 'eds-theme' ) }
							path={ LINKEDIN_ICON_PATH }
						/>
						<SocialIcon
							href={ githubUrl || '#' }
							label={ __( 'GitHub', 'eds-theme' ) }
							path={ GITHUB_ICON_PATH }
						/>
					</div>
				</div>
			</div>
		</>
	);
}
