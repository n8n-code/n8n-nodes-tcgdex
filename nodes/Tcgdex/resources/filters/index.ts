import type { INodeProperties } from 'n8n-workflow';

export const filtersDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					]
				}
			},
			"options": [
				{
					"name": "GET Categories",
					"value": "GET Categories",
					"action": "GET Categories",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/categories"
						}
					}
				},
				{
					"name": "GET Dex Ids",
					"value": "GET Dex Ids",
					"action": "GET Dex Ids",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/dex-ids"
						}
					}
				},
				{
					"name": "GET Energy Types",
					"value": "GET Energy Types",
					"action": "GET Energy Types",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/energy-types"
						}
					}
				},
				{
					"name": "GET Hp",
					"value": "GET Hp",
					"action": "GET Hp",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/hp"
						}
					}
				},
				{
					"name": "GET Illustrators",
					"value": "GET Illustrators",
					"action": "GET Illustrators",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/illustrators"
						}
					}
				},
				{
					"name": "GET Rarities",
					"value": "GET Rarities",
					"action": "GET Rarities",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rarities"
						}
					}
				},
				{
					"name": "GET Regulation Marks",
					"value": "GET Regulation Marks",
					"action": "GET Regulation Marks",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/regulation-marks"
						}
					}
				},
				{
					"name": "GET Retreats",
					"value": "GET Retreats",
					"action": "GET Retreats",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/retreats"
						}
					}
				},
				{
					"name": "GET Series",
					"value": "GET Series",
					"action": "GET Series",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/series"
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
							"url": "=/sets"
						}
					}
				},
				{
					"name": "GET Stages",
					"value": "GET Stages",
					"action": "GET Stages",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/stages"
						}
					}
				},
				{
					"name": "GET Suffixes",
					"value": "GET Suffixes",
					"action": "GET Suffixes",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/suffixes"
						}
					}
				},
				{
					"name": "GET Trainer Types",
					"value": "GET Trainer Types",
					"action": "GET Trainer Types",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/trainer-types"
						}
					}
				},
				{
					"name": "GET Types",
					"value": "GET Types",
					"action": "GET Types",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/types"
						}
					}
				},
				{
					"name": "GET Variants",
					"value": "GET Variants",
					"action": "GET Variants",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/variants"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Categories"
					]
				}
			}
		},
		{
			"displayName": "GET /dex-ids",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Dex Ids"
					]
				}
			}
		},
		{
			"displayName": "GET /energy-types",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Energy Types"
					]
				}
			}
		},
		{
			"displayName": "GET /hp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Hp"
					]
				}
			}
		},
		{
			"displayName": "GET /illustrators",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Illustrators"
					]
				}
			}
		},
		{
			"displayName": "GET /rarities",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Rarities"
					]
				}
			}
		},
		{
			"displayName": "GET /regulation-marks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Regulation Marks"
					]
				}
			}
		},
		{
			"displayName": "GET /retreats",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Retreats"
					]
				}
			}
		},
		{
			"displayName": "GET /series",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Series"
					]
				}
			}
		},
		{
			"displayName": "GET /sets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Sets"
					]
				}
			}
		},
		{
			"displayName": "GET /stages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Stages"
					]
				}
			}
		},
		{
			"displayName": "GET /suffixes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Suffixes"
					]
				}
			}
		},
		{
			"displayName": "GET /trainer-types",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Trainer Types"
					]
				}
			}
		},
		{
			"displayName": "GET /types",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Types"
					]
				}
			}
		},
		{
			"displayName": "GET /variants",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Filters"
					],
					"operation": [
						"GET Variants"
					]
				}
			}
		},
];
