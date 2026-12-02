import { registerBlockType } from '@wordpress/blocks';
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	RichText,
	URLInput,
} from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	TextareaControl,
	Button,
} from '@wordpress/components';
import { Fragment } from '@wordpress/element';

const blockIcon = 'layout';

registerBlockType('alpesh-portfolio/hero', {
	apiVersion: 2,
	title: __('Portfolio Hero', 'alpesh-gutenberg-portfolio'),
	icon: blockIcon,
	category: 'design',
	description: __('A responsive hero section with editable content and a button.', 'alpesh-gutenberg-portfolio'),
	attributes: {
		eyebrow: { type: 'string', default: 'WELCOME' },
		title: { type: 'string', default: 'Build something remarkable.' },
		description: { type: 'string', default: 'A flexible hero section created with a custom Gutenberg block.' },
		buttonText: { type: 'string', default: 'Explore services' },
		buttonUrl: { type: 'string', default: '#' },
	},
	edit: ({ attributes, setAttributes }) => {
		const props = useBlockProps({ className: 'agpb-editor-preview agpb-hero-preview' });
		return (
			<Fragment>
				<InspectorControls>
					<PanelBody title={__('Hero settings', 'alpesh-gutenberg-portfolio')}>
						<TextControl label={__('Eyebrow', 'alpesh-gutenberg-portfolio')} value={attributes.eyebrow} onChange={(eyebrow) => setAttributes({ eyebrow })} />
						<TextControl label={__('Button label', 'alpesh-gutenberg-portfolio')} value={attributes.buttonText} onChange={(buttonText) => setAttributes({ buttonText })} />
						<p><strong>{__('Button URL', 'alpesh-gutenberg-portfolio')}</strong></p>
						<URLInput value={attributes.buttonUrl} onChange={(buttonUrl) => setAttributes({ buttonUrl })} />
					</PanelBody>
				</InspectorControls>
				<section {...props}>
					<RichText tagName="p" className="agpb-eyebrow" value={attributes.eyebrow} onChange={(eyebrow) => setAttributes({ eyebrow })} placeholder={__('Eyebrow…', 'alpesh-gutenberg-portfolio')} />
					<RichText tagName="h2" className="agpb-hero__title" value={attributes.title} onChange={(title) => setAttributes({ title })} placeholder={__('Add a compelling headline…', 'alpesh-gutenberg-portfolio')} />
					<RichText tagName="p" className="agpb-hero__description" value={attributes.description} onChange={(description) => setAttributes({ description })} placeholder={__('Describe your offer…', 'alpesh-gutenberg-portfolio')} />
					<span className="agpb-button">{attributes.buttonText || __('Add button label in settings', 'alpesh-gutenberg-portfolio')}</span>
				</section>
			</Fragment>
		);
	},
	save: () => null,
});

const defaultServices = [
	{ title: 'Custom Development', text: 'Purpose-built WordPress functionality tailored to business requirements.' },
	{ title: 'Platform Engineering', text: 'Maintainable architecture, integrations and scalable delivery practices.' },
	{ title: 'Security & Performance', text: 'Practical improvements for safer, faster and more reliable websites.' },
];

registerBlockType('alpesh-portfolio/services', {
	apiVersion: 2,
	title: __('Services Grid', 'alpesh-gutenberg-portfolio'),
	icon: 'screenoptions',
	category: 'design',
	description: __('An editable grid of service cards rendered dynamically in PHP.', 'alpesh-gutenberg-portfolio'),
	attributes: {
		heading: { type: 'string', default: 'What I can help you build' },
		items: { type: 'array', default: defaultServices },
	},
	edit: ({ attributes, setAttributes }) => {
		const props = useBlockProps({ className: 'agpb-editor-preview' });
		const updateItem = (index, key, value) => {
			const items = [...attributes.items];
			items[index] = { ...items[index], [key]: value };
			setAttributes({ items });
		};
		const addItem = () => setAttributes({ items: [...attributes.items, { title: 'New service', text: 'Describe this service.' }] });
		const removeItem = (index) => setAttributes({ items: attributes.items.filter((_, i) => i !== index) });
		return (
			<Fragment>
				<InspectorControls>
					<PanelBody title={__('Services', 'alpesh-gutenberg-portfolio')}>
						{attributes.items.map((item, index) => (
							<div className="agpb-inspector-item" key={index}>
								<TextControl label={__('Service title', 'alpesh-gutenberg-portfolio')} value={item.title} onChange={(value) => updateItem(index, 'title', value)} />
								<TextareaControl label={__('Description', 'alpesh-gutenberg-portfolio')} value={item.text} onChange={(value) => updateItem(index, 'text', value)} />
								<Button isDestructive variant="secondary" onClick={() => removeItem(index)}>{__('Remove service', 'alpesh-gutenberg-portfolio')}</Button>
							</div>
						))}
						<Button variant="primary" onClick={addItem}>{__('Add service', 'alpesh-gutenberg-portfolio')}</Button>
					</PanelBody>
				</InspectorControls>
				<section {...props}>
					<RichText tagName="h2" className="agpb-section__title" value={attributes.heading} onChange={(heading) => setAttributes({ heading })} />
					<div className="agpb-grid">
						{attributes.items.map((item, index) => (
							<article className="agpb-card" key={index}>
								<RichText tagName="h3" value={item.title} onChange={(value) => updateItem(index, 'title', value)} />
								<RichText tagName="p" value={item.text} onChange={(value) => updateItem(index, 'text', value)} />
							</article>
						))}
					</div>
				</section>
			</Fragment>
		);
	},
	save: () => null,
});

const defaultTestimonials = [
	{ quote: 'The team delivered a thoughtful, maintainable solution and communicated clearly throughout.', name: 'Project Stakeholder', role: 'Digital Programme Lead' },
	{ quote: 'A reliable technical partner who understands both platform details and business outcomes.', name: 'Technology Manager', role: 'Enterprise Client' },
];

registerBlockType('alpesh-portfolio/testimonials', {
	apiVersion: 2,
	title: __('Testimonials', 'alpesh-gutenberg-portfolio'),
	icon: 'format-quote',
	category: 'text',
	description: __('Editable testimonial cards with server-side frontend rendering.', 'alpesh-gutenberg-portfolio'),
	attributes: {
		heading: { type: 'string', default: 'What collaborators say' },
		items: { type: 'array', default: defaultTestimonials },
	},
	edit: ({ attributes, setAttributes }) => {
		const props = useBlockProps({ className: 'agpb-editor-preview' });
		const updateItem = (index, key, value) => {
			const items = [...attributes.items];
			items[index] = { ...items[index], [key]: value };
			setAttributes({ items });
		};
		const addItem = () => setAttributes({ items: [...attributes.items, { quote: 'Add a testimonial.', name: 'Name', role: 'Role' }] });
		const removeItem = (index) => setAttributes({ items: attributes.items.filter((_, i) => i !== index) });
		return (
			<Fragment>
				<InspectorControls>
					<PanelBody title={__('Testimonials', 'alpesh-gutenberg-portfolio')}>
						{attributes.items.map((item, index) => (
							<div className="agpb-inspector-item" key={index}>
								<TextareaControl label={__('Quote', 'alpesh-gutenberg-portfolio')} value={item.quote} onChange={(value) => updateItem(index, 'quote', value)} />
								<TextControl label={__('Name', 'alpesh-gutenberg-portfolio')} value={item.name} onChange={(value) => updateItem(index, 'name', value)} />
								<TextControl label={__('Role', 'alpesh-gutenberg-portfolio')} value={item.role} onChange={(value) => updateItem(index, 'role', value)} />
								<Button isDestructive variant="secondary" onClick={() => removeItem(index)}>{__('Remove testimonial', 'alpesh-gutenberg-portfolio')}</Button>
							</div>
						))}
						<Button variant="primary" onClick={addItem}>{__('Add testimonial', 'alpesh-gutenberg-portfolio')}</Button>
					</PanelBody>
				</InspectorControls>
				<section {...props}>
					<RichText tagName="h2" className="agpb-section__title" value={attributes.heading} onChange={(heading) => setAttributes({ heading })} />
					<div className="agpb-grid">
						{attributes.items.map((item, index) => (
							<article className="agpb-card" key={index}>
								<RichText tagName="p" value={item.quote} onChange={(value) => updateItem(index, 'quote', value)} />
								<strong>{item.name}</strong> <span>{item.role}</span>
							</article>
						))}
					</div>
				</section>
			</Fragment>
		);
	},
	save: () => null,
});

registerBlockType('alpesh-portfolio/cta', {
	apiVersion: 2,
	title: __('Call to Action', 'alpesh-gutenberg-portfolio'),
	icon: 'megaphone',
	category: 'design',
	description: __('A conversion-focused call-to-action section.', 'alpesh-gutenberg-portfolio'),
	attributes: {
		heading: { type: 'string', default: 'Ready to improve your WordPress platform?' },
		description: { type: 'string', default: 'Let’s discuss a practical, scalable solution for your next project.' },
		buttonText: { type: 'string', default: 'Get in touch' },
		buttonUrl: { type: 'string', default: '#contact' },
	},
	edit: ({ attributes, setAttributes }) => {
		const props = useBlockProps({ className: 'agpb-editor-preview agpb-cta-preview' });
		return (
			<Fragment>
				<InspectorControls>
					<PanelBody title={__('Call to action settings', 'alpesh-gutenberg-portfolio')}>
						<TextControl label={__('Button label', 'alpesh-gutenberg-portfolio')} value={attributes.buttonText} onChange={(buttonText) => setAttributes({ buttonText })} />
						<p><strong>{__('Button URL', 'alpesh-gutenberg-portfolio')}</strong></p>
						<URLInput value={attributes.buttonUrl} onChange={(buttonUrl) => setAttributes({ buttonUrl })} />
					</PanelBody>
				</InspectorControls>
				<section {...props}>
					<RichText tagName="h2" value={attributes.heading} onChange={(heading) => setAttributes({ heading })} />
					<RichText tagName="p" value={attributes.description} onChange={(description) => setAttributes({ description })} />
					<span className="agpb-button">{attributes.buttonText}</span>
				</section>
			</Fragment>
		);
	},
	save: () => null,
});
