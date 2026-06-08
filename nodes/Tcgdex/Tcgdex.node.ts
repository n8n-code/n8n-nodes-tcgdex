import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { cardsDescription } from './resources/cards';
import { filtersDescription } from './resources/filters';

export class Tcgdex implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'tcgdex',
		name: 'N8nDevTcgdex',
		icon: { light: 'file:./tcgdex.png', dark: 'file:./tcgdex.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Multilanguage Pokémon TCG Database with Cards Pictures and most of the informations contained on the cards',
		defaults: { name: 'tcgdex' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevTcgdexApi',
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
					"name": "Cards",
					"value": "Cards",
					"description": "Fetch cards globally"
				},
				{
					"name": "Filters",
					"value": "Filters",
					"description": "differents requests to filter cards"
				}
			],
			"default": ""
		},
		...cardsDescription,
		...filtersDescription
		],
	};
}
