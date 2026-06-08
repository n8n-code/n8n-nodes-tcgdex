import type { INodeProperties } from 'n8n-workflow';

export const cardsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Cards"
					]
				}
			},
			"options": [
				{
					"name": "Cards",
					"value": "Cards",
					"action": "fetch the list of cards",
					"description": "desc",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/cards"
						}
					}
				},
				{
					"name": "Find Pets By Tags",
					"value": "Find Pets By Tags",
					"action": "Finds Card by Global ID",
					"description": "Find a defined card thatusing its global id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/cards/{{$parameter[\"cardId\"]}}"
						}
					}
				},
				{
					"name": "GET Sets",
					"value": "GET Sets",
					"action": "GET Sets",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sets/{{$parameter[\"set\"]}}/{{$parameter[\"cardLocalId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /cards",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cards"
					],
					"operation": [
						"Cards"
					]
				}
			}
		},
		{
			"displayName": "GET /cards/{cardId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cards"
					],
					"operation": [
						"Find Pets By Tags"
					]
				}
			}
		},
		{
			"displayName": "Card Id",
			"name": "cardId",
			"required": true,
			"description": "Tags to filter by",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Cards"
					],
					"operation": [
						"Find Pets By Tags"
					]
				}
			}
		},
		{
			"displayName": "GET /sets/{set}/{cardLocalId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Cards"
					],
					"operation": [
						"GET Sets"
					]
				}
			}
		},
		{
			"displayName": "Set",
			"name": "set",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Cards"
					],
					"operation": [
						"GET Sets"
					]
				}
			}
		},
		{
			"displayName": "Card Local Id",
			"name": "cardLocalId",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Cards"
					],
					"operation": [
						"GET Sets"
					]
				}
			}
		},
];
