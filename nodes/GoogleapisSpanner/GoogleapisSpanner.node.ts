import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { projectsDescription } from './resources/projects';
import { scansDescription } from './resources/scans';

export class GoogleapisSpanner implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Spanner',
		name: 'N8nDevGoogleapisSpanner',
		icon: { light: 'file:./googleapis-spanner.png', dark: 'file:./googleapis-spanner.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Cloud Spanner is a managed, globally consistent, scalable relational database service.',
		defaults: { name: 'Googleapis Spanner' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisSpannerApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Projects",
					"value": "Projects",
					"description": ""
				},
				{
					"name": "Scans",
					"value": "Scans",
					"description": ""
				}
			],
			"default": ""
		},
		...projectsDescription,
		...scansDescription
		],
	};
}
