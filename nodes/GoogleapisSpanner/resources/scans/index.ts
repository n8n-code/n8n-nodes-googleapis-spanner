import type { INodeProperties } from 'n8n-workflow';

export const scansDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Scans"
					]
				}
			},
			"options": [
				{
					"name": "Spanner Scans List",
					"value": "Spanner Scans List",
					"action": "Spanner Scans List",
					"description": "Return available scans given a Database-specific resource name.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/{parent}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scans"
					],
					"operation": [
						"Spanner Scans List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The unique name of the parent resource, specific to the Database service implementing this interface.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scans"
					],
					"operation": [
						"Spanner Scans List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "A filter expression to restrict the results based on information present in the available Scan collection. The filter applies to all fields within the Scan message except for `data`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scans"
					],
					"operation": [
						"Spanner Scans List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of items to return.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scans"
					],
					"operation": [
						"Spanner Scans List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The next_page_token value returned from a previous List request, if any.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scans"
					],
					"operation": [
						"Spanner Scans List"
					]
				}
			}
		},
		{
			"displayName": "View",
			"name": "view",
			"description": "Specifies which parts of the Scan should be returned in the response. Note, only the SUMMARY view (the default) is currently supported for ListScans.",
			"default": "VIEW_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "VIEW UNSPECIFIED",
					"value": "VIEW_UNSPECIFIED"
				},
				{
					"name": "SUMMARY",
					"value": "SUMMARY"
				},
				{
					"name": "FULL",
					"value": "FULL"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "view",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scans"
					],
					"operation": [
						"Spanner Scans List"
					]
				}
			}
		},
];
