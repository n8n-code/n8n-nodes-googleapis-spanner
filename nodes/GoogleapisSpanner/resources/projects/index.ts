import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Spanner Projects Instances Databases Drop Database",
					"value": "Spanner Projects Instances Databases Drop Database",
					"action": "Spanner Projects Instances Databases Drop Database",
					"description": "Drops (aka deletes) a Cloud Spanner database. Completed backups for the database will be retained according to their `expire_time`. Note: Cloud Spanner might continue to accept requests for a few seconds after the database has been deleted.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/{{$parameter[\"database\"]}}"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Get Ddl",
					"value": "Spanner Projects Instances Databases Get Ddl",
					"action": "Spanner Projects Instances Databases Get Ddl",
					"description": "Returns the schema of a Cloud Spanner database as a list of formatted DDL statements. This method does not show pending schema updates, those may be queried using the Operations API.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"database\"]}}/ddl"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Update Ddl",
					"value": "Spanner Projects Instances Databases Update Ddl",
					"action": "Spanner Projects Instances Databases Update Ddl",
					"description": "Updates the schema of a Cloud Spanner database by creating/altering/dropping tables, columns, indexes, etc. The returned long-running operation will have a name of the format `/operations/` and can be used to track execution of the schema change(s). The metadata field type is UpdateDatabaseDdlMetadata. The operation has no response.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1/{{$parameter[\"database\"]}}/ddl"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions List",
					"value": "Spanner Projects Instances Databases Sessions List",
					"action": "Spanner Projects Instances Databases Sessions List",
					"description": "Lists all sessions in a given database.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"database\"]}}/sessions"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Create",
					"value": "Spanner Projects Instances Databases Sessions Create",
					"action": "Spanner Projects Instances Databases Sessions Create",
					"description": "Creates a new session. A session can be used to perform transactions that read and/or modify data in a Cloud Spanner database. Sessions are meant to be reused for many consecutive transactions. Sessions can only execute one transaction at a time. To execute multiple concurrent read-write/write-only transactions, create multiple sessions. Note that standalone reads and queries use a transaction internally, and count toward the one transaction limit. Active sessions use additional server resources, so it is a good idea to delete idle and unneeded sessions. Aside from explicit deletes, Cloud Spanner may delete sessions for which no operations are sent for more than an hour. If a session is deleted, requests to it return `NOT_FOUND`. Idle sessions can be kept alive by sending a trivial SQL query periodically, e.g., `\"SELECT 1\"`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"database\"]}}/sessions"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Batch Create",
					"value": "Spanner Projects Instances Databases Sessions Batch Create",
					"action": "Spanner Projects Instances Databases Sessions Batch Create",
					"description": "Creates multiple new sessions. This API can be used to initialize a session cache on the clients. See https://goo.gl/TgSFN2 for best practices on session cache management.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"database\"]}}/sessions:batchCreate"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Operations Delete",
					"value": "Spanner Projects Instances Operations Delete",
					"action": "Spanner Projects Instances Operations Delete",
					"description": "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Operations List",
					"value": "Spanner Projects Instances Operations List",
					"action": "Spanner Projects Instances Operations List",
					"description": "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Patch",
					"value": "Spanner Projects Instances Databases Patch",
					"action": "Spanner Projects Instances Databases Patch",
					"description": "Updates a Cloud Spanner database. The returned long-running operation can be used to track the progress of updating the database. If the named database does not exist, returns `NOT_FOUND`. While the operation is pending: * The database's reconciling field is set to true. * Cancelling the operation is best-effort. If the cancellation succeeds, the operation metadata's cancel_time is set, the updates are reverted, and the operation terminates with a `CANCELLED` status. * New UpdateDatabase requests will return a `FAILED_PRECONDITION` error until the pending operation is done (returns successfully or with error). * Reading the database via the API continues to give the pre-request values. Upon completion of the returned operation: * The new values are in effect and readable via the API. * The database's reconciling field becomes false. The returned long-running operation will have a name of the format `projects//instances//databases//operations/` and can be used to track the database modification. The metadata field type is UpdateDatabaseMetadata. The response field type is Database, if successful.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Get Scans",
					"value": "Spanner Projects Instances Databases Get Scans",
					"action": "Spanner Projects Instances Databases Get Scans",
					"description": "Request a specific scan with Database-specific data for Cloud Key Visualizer.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}/scans"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Operations Cancel",
					"value": "Spanner Projects Instances Operations Cancel",
					"action": "Spanner Projects Instances Operations Cancel",
					"description": "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:cancel"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Backup Operations List",
					"value": "Spanner Projects Instances Backup Operations List",
					"action": "Spanner Projects Instances Backup Operations List",
					"description": "Lists the backup long-running operations in the given instance. A backup operation has a name of the form `projects//instances//backups//operations/`. The long-running operation metadata field type `metadata.type_url` describes the type of the metadata. Operations returned include those that have completed/failed/canceled within the last 7 days, and pending operations. Operations returned are ordered by `operation.metadata.value.progress.start_time` in descending order starting from the most recently started operation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/backupOperations"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Backups List",
					"value": "Spanner Projects Instances Backups List",
					"action": "Spanner Projects Instances Backups List",
					"description": "Lists completed and pending backups. Backups returned are ordered by `create_time` in descending order, starting from the most recent `create_time`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/backups"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Backups Create",
					"value": "Spanner Projects Instances Backups Create",
					"action": "Spanner Projects Instances Backups Create",
					"description": "Starts creating a new Cloud Spanner Backup. The returned backup long-running operation will have a name of the format `projects//instances//backups//operations/` and can be used to track creation of the backup. The metadata field type is CreateBackupMetadata. The response field type is Backup, if successful. Cancelling the returned operation will stop the creation and delete the backup. There can be only one pending backup creation per database. Backup creation of different databases can run concurrently.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/backups"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Backups Copy",
					"value": "Spanner Projects Instances Backups Copy",
					"action": "Spanner Projects Instances Backups Copy",
					"description": "Starts copying a Cloud Spanner Backup. The returned backup long-running operation will have a name of the format `projects//instances//backups//operations/` and can be used to track copying of the backup. The operation is associated with the destination backup. The metadata field type is CopyBackupMetadata. The response field type is Backup, if successful. Cancelling the returned operation will stop the copying and delete the destination backup. Concurrent CopyBackup requests can run on the same source backup.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/backups:copy"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Database Operations List",
					"value": "Spanner Projects Instances Database Operations List",
					"action": "Spanner Projects Instances Database Operations List",
					"description": "Lists database longrunning-operations. A database operation has a name of the form `projects//instances//databases//operations/`. The long-running operation metadata field type `metadata.type_url` describes the type of the metadata. Operations returned include those that have completed/failed/canceled within the last 7 days, and pending operations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/databaseOperations"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Database Roles List",
					"value": "Spanner Projects Instances Databases Database Roles List",
					"action": "Spanner Projects Instances Databases Database Roles List",
					"description": "Lists Cloud Spanner database roles.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/databaseRoles"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases List",
					"value": "Spanner Projects Instances Databases List",
					"action": "Spanner Projects Instances Databases List",
					"description": "Lists Cloud Spanner databases.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/databases"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Create",
					"value": "Spanner Projects Instances Databases Create",
					"action": "Spanner Projects Instances Databases Create",
					"description": "Creates a new Cloud Spanner database and starts to prepare it for serving. The returned long-running operation will have a name of the format `/operations/` and can be used to track preparation of the database. The metadata field type is CreateDatabaseMetadata. The response field type is Database, if successful.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/databases"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Restore",
					"value": "Spanner Projects Instances Databases Restore",
					"action": "Spanner Projects Instances Databases Restore",
					"description": "Create a new database by restoring from a completed backup. The new database must be in the same project and in an instance with the same instance configuration as the instance containing the backup. The returned database long-running operation has a name of the format `projects//instances//databases//operations/`, and can be used to track the progress of the operation, and to cancel it. The metadata field type is RestoreDatabaseMetadata. The response type is Database, if successful. Cancelling the returned operation will stop the restore and delete the database. There can be only one database being restored into an instance at a time. Once the restore operation completes, a new restore operation can be initiated, without waiting for the optimize operation associated with the first restore to complete.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/databases:restore"
						}
					}
				},
				{
					"name": "Spanner Projects Instance Config Operations List",
					"value": "Spanner Projects Instance Config Operations List",
					"action": "Spanner Projects Instance Config Operations List",
					"description": "Lists the user-managed instance config long-running operations in the given project. An instance config operation has a name of the form `projects//instanceConfigs//operations/`. The long-running operation metadata field type `metadata.type_url` describes the type of the metadata. Operations returned include those that have completed/failed/canceled within the last 7 days, and pending operations. Operations returned are ordered by `operation.metadata.value.start_time` in descending order starting from the most recently started operation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/instanceConfigOperations"
						}
					}
				},
				{
					"name": "Spanner Projects Instance Configs List",
					"value": "Spanner Projects Instance Configs List",
					"action": "Spanner Projects Instance Configs List",
					"description": "Lists the supported instance configurations for a given project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/instanceConfigs"
						}
					}
				},
				{
					"name": "Spanner Projects Instance Configs Create",
					"value": "Spanner Projects Instance Configs Create",
					"action": "Spanner Projects Instance Configs Create",
					"description": "Creates an instance config and begins preparing it to be used. The returned long-running operation can be used to track the progress of preparing the new instance config. The instance config name is assigned by the caller. If the named instance config already exists, `CreateInstanceConfig` returns `ALREADY_EXISTS`. Immediately after the request returns: * The instance config is readable via the API, with all requested attributes. The instance config's reconciling field is set to true. Its state is `CREATING`. While the operation is pending: * Cancelling the operation renders the instance config immediately unreadable via the API. * Except for deleting the creating resource, all other attempts to modify the instance config are rejected. Upon completion of the returned operation: * Instances can be created using the instance configuration. * The instance config's reconciling field becomes false. Its state becomes `READY`. The returned long-running operation will have a name of the format `/operations/` and can be used to track creation of the instance config. The metadata field type is CreateInstanceConfigMetadata. The response field type is InstanceConfig, if successful. Authorization requires `spanner.instanceConfigs.create` permission on the resource parent.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/instanceConfigs"
						}
					}
				},
				{
					"name": "Spanner Projects Instances List",
					"value": "Spanner Projects Instances List",
					"action": "Spanner Projects Instances List",
					"description": "Lists all instances in the given project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/instances"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Create",
					"value": "Spanner Projects Instances Create",
					"action": "Spanner Projects Instances Create",
					"description": "Creates an instance and begins preparing it to begin serving. The returned long-running operation can be used to track the progress of preparing the new instance. The instance name is assigned by the caller. If the named instance already exists, `CreateInstance` returns `ALREADY_EXISTS`. Immediately upon completion of this request: * The instance is readable via the API, with all requested attributes but no allocated resources. Its state is `CREATING`. Until completion of the returned operation: * Cancelling the operation renders the instance immediately unreadable via the API. * The instance can be deleted. * All other attempts to modify the instance are rejected. Upon completion of the returned operation: * Billing for all successfully-allocated resources begins (some types may have lower than the requested levels). * Databases can be created in the instance. * The instance's allocated resource levels are readable via the API. * The instance's state becomes `READY`. The returned long-running operation will have a name of the format `/operations/` and can be used to track creation of the instance. The metadata field type is CreateInstanceMetadata. The response field type is Instance, if successful.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/instances"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Get Iam Policy",
					"value": "Spanner Projects Instances Databases Get Iam Policy",
					"action": "Spanner Projects Instances Databases Get Iam Policy",
					"description": "Gets the access control policy for a database or backup resource. Returns an empty policy if a database or backup exists but does not have a policy set. Authorization requires `spanner.databases.getIamPolicy` permission on resource. For backups, authorization requires `spanner.backups.getIamPolicy` permission on resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"resource\"]}}:getIamPolicy"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Set Iam Policy",
					"value": "Spanner Projects Instances Databases Set Iam Policy",
					"action": "Spanner Projects Instances Databases Set Iam Policy",
					"description": "Sets the access control policy on a database or backup resource. Replaces any existing policy. Authorization requires `spanner.databases.setIamPolicy` permission on resource. For backups, authorization requires `spanner.backups.setIamPolicy` permission on resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"resource\"]}}:setIamPolicy"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Database Roles Test Iam Permissions",
					"value": "Spanner Projects Instances Databases Database Roles Test Iam Permissions",
					"action": "Spanner Projects Instances Databases Database Roles Test Iam Permissions",
					"description": "Returns permissions that the caller has on the specified database or backup resource. Attempting this RPC on a non-existent Cloud Spanner database will result in a NOT_FOUND error if the user has `spanner.databases.list` permission on the containing Cloud Spanner instance. Otherwise returns an empty set of permissions. Calling this method on a backup that does not exist will result in a NOT_FOUND error if the user has `spanner.backups.list` permission on the containing instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"resource\"]}}:testIamPermissions"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Begin Transaction",
					"value": "Spanner Projects Instances Databases Sessions Begin Transaction",
					"action": "Spanner Projects Instances Databases Sessions Begin Transaction",
					"description": "Begins a new transaction. This step can often be skipped: Read, ExecuteSql and Commit can begin a new transaction as a side-effect.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"session\"]}}:beginTransaction"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Commit",
					"value": "Spanner Projects Instances Databases Sessions Commit",
					"action": "Spanner Projects Instances Databases Sessions Commit",
					"description": "Commits a transaction. The request includes the mutations to be applied to rows in the database. `Commit` might return an `ABORTED` error. This can occur at any time; commonly, the cause is conflicts with concurrent transactions. However, it can also happen for a variety of other reasons. If `Commit` returns `ABORTED`, the caller should re-attempt the transaction from the beginning, re-using the same session. On very rare occasions, `Commit` might return `UNKNOWN`. This can happen, for example, if the client job experiences a 1+ hour networking failure. At that point, Cloud Spanner has lost track of the transaction outcome and we recommend that you perform another read from the database to see the state of things as they are now.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"session\"]}}:commit"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Execute Batch Dml",
					"value": "Spanner Projects Instances Databases Sessions Execute Batch Dml",
					"action": "Spanner Projects Instances Databases Sessions Execute Batch Dml",
					"description": "Executes a batch of SQL DML statements. This method allows many statements to be run with lower latency than submitting them sequentially with ExecuteSql. Statements are executed in sequential order. A request can succeed even if a statement fails. The ExecuteBatchDmlResponse.status field in the response provides information about the statement that failed. Clients must inspect this field to determine whether an error occurred. Execution stops after the first failed statement; the remaining statements are not executed.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"session\"]}}:executeBatchDml"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Execute SQL",
					"value": "Spanner Projects Instances Databases Sessions Execute SQL",
					"action": "Spanner Projects Instances Databases Sessions Execute SQL",
					"description": "Executes an SQL statement, returning all results in a single reply. This method cannot be used to return a result set larger than 10 MiB; if the query yields more data than that, the query fails with a `FAILED_PRECONDITION` error. Operations inside read-write transactions might return `ABORTED`. If this occurs, the application should restart the transaction from the beginning. See Transaction for more details. Larger result sets can be fetched in streaming fashion by calling ExecuteStreamingSql instead.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"session\"]}}:executeSql"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Execute Streaming SQL",
					"value": "Spanner Projects Instances Databases Sessions Execute Streaming SQL",
					"action": "Spanner Projects Instances Databases Sessions Execute Streaming SQL",
					"description": "Like ExecuteSql, except returns the result set as a stream. Unlike ExecuteSql, there is no limit on the size of the returned result set. However, no individual row in the result set can exceed 100 MiB, and no column value can exceed 10 MiB.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"session\"]}}:executeStreamingSql"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Partition Query",
					"value": "Spanner Projects Instances Databases Sessions Partition Query",
					"action": "Spanner Projects Instances Databases Sessions Partition Query",
					"description": "Creates a set of partition tokens that can be used to execute a query operation in parallel. Each of the returned partition tokens can be used by ExecuteStreamingSql to specify a subset of the query result to read. The same session and read-only transaction must be used by the PartitionQueryRequest used to create the partition tokens and the ExecuteSqlRequests that use the partition tokens. Partition tokens become invalid when the session used to create them is deleted, is idle for too long, begins a new transaction, or becomes too old. When any of these happen, it is not possible to resume the query, and the whole operation must be restarted from the beginning.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"session\"]}}:partitionQuery"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Partition Read",
					"value": "Spanner Projects Instances Databases Sessions Partition Read",
					"action": "Spanner Projects Instances Databases Sessions Partition Read",
					"description": "Creates a set of partition tokens that can be used to execute a read operation in parallel. Each of the returned partition tokens can be used by StreamingRead to specify a subset of the read result to read. The same session and read-only transaction must be used by the PartitionReadRequest used to create the partition tokens and the ReadRequests that use the partition tokens. There are no ordering guarantees on rows returned among the returned partition tokens, or even within each individual StreamingRead call issued with a partition_token. Partition tokens become invalid when the session used to create them is deleted, is idle for too long, begins a new transaction, or becomes too old. When any of these happen, it is not possible to resume the read, and the whole operation must be restarted from the beginning.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"session\"]}}:partitionRead"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Read",
					"value": "Spanner Projects Instances Databases Sessions Read",
					"action": "Spanner Projects Instances Databases Sessions Read",
					"description": "Reads rows from the database using key lookups and scans, as a simple key/value style alternative to ExecuteSql. This method cannot be used to return a result set larger than 10 MiB; if the read matches more data than that, the read fails with a `FAILED_PRECONDITION` error. Reads inside read-write transactions might return `ABORTED`. If this occurs, the application should restart the transaction from the beginning. See Transaction for more details. Larger result sets can be yielded in streaming fashion by calling StreamingRead instead.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"session\"]}}:read"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Rollback",
					"value": "Spanner Projects Instances Databases Sessions Rollback",
					"action": "Spanner Projects Instances Databases Sessions Rollback",
					"description": "Rolls back a transaction, releasing any locks it holds. It is a good idea to call this for any transaction that includes one or more Read or ExecuteSql requests and ultimately decides not to commit. `Rollback` returns `OK` if it successfully aborts the transaction, the transaction was already aborted, or the transaction is not found. `Rollback` never returns `ABORTED`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"session\"]}}:rollback"
						}
					}
				},
				{
					"name": "Spanner Projects Instances Databases Sessions Streaming Read",
					"value": "Spanner Projects Instances Databases Sessions Streaming Read",
					"action": "Spanner Projects Instances Databases Sessions Streaming Read",
					"description": "Like Read, except returns the result set as a stream. Unlike Read, there is no limit on the size of the returned result set. However, no individual row in the result set can exceed 100 MiB, and no column value can exceed 10 MiB.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"session\"]}}:streamingRead"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1/{database}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Drop Database"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"required": true,
			"description": "Required. The database to be dropped.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Drop Database"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{database}/ddl",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Get Ddl"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"required": true,
			"description": "Required. The database whose schema we wish to get. Values are of the form `projects//instances//databases/`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Get Ddl"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1/{database}/ddl",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Update Ddl"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"required": true,
			"description": "Required. The database to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Update Ddl"
					]
				}
			}
		},
		{
			"displayName": "Operation ID",
			"name": "operationId",
			"type": "string",
			"default": "",
			"description": "If empty, the new update request is assigned an automatically-generated operation ID. Otherwise, `operation_id` is used to construct the name of the resulting Operation. Specifying an explicit operation ID simplifies determining whether the statements were executed in the event that the UpdateDatabaseDdl call is replayed, or the return value is otherwise lost: the database and `operation_id` fields can be combined to form the name of the resulting longrunning.Operation: `/operations/`. `operation_id` should be unique within the database, and must be a valid identifier: `a-z*`. Note that automatically-generated operation IDs always begin with an underscore. If the named operation already exists, UpdateDatabaseDdl returns `ALREADY_EXISTS`.",
			"routing": {
				"send": {
					"property": "operationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Update Ddl"
					]
				}
			}
		},
		{
			"displayName": "Proto Descriptors",
			"name": "protoDescriptors",
			"type": "string",
			"default": "",
			"description": "Optional. Proto descriptors used by CREATE/ALTER PROTO BUNDLE statements. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). To generate it, [install](https://grpc.io/docs/protoc-installation/) and run `protoc` with --include_imports and --descriptor_set_out. For example, to generate for moon/shot/app.proto, run \"\"\" $protoc --proto_path=/app_path --proto_path=/lib_path \\ --include_imports \\ --descriptor_set_out=descriptors.data \\ moon/shot/app.proto \"\"\" For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).",
			"routing": {
				"send": {
					"property": "protoDescriptors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Update Ddl"
					]
				}
			}
		},
		{
			"displayName": "Statements",
			"name": "statements",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Required. DDL statements to be applied to the database.",
			"routing": {
				"send": {
					"property": "statements",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Update Ddl"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{database}/sessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions List"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"required": true,
			"description": "Required. The database in which to list sessions.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "An expression for filtering the results of the request. Filter rules are case insensitive. The fields eligible for filtering are: * `labels.key` where key is the name of a label Some examples of using filters are: * `labels.env:*` --> The session has the label \"env\". * `labels.env:dev` --> The session has the label \"env\" and the value of the label contains the string \"dev\".",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of sessions to be returned in the response. If 0 or less, defaults to the server's maximum allowed page size.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "If non-empty, `page_token` should contain a next_page_token from a previous ListSessionsResponse.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{database}/sessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Create"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"required": true,
			"description": "Required. The database in which the new session is created.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Create"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "session",
			"type": "json",
			"default": "{}",
			"description": "A session in the Cloud Spanner API.",
			"routing": {
				"send": {
					"property": "session",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Create"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{database}/sessions:batchCreate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Batch Create"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"required": true,
			"description": "Required. The database in which the new sessions are created.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Batch Create"
					]
				}
			}
		},
		{
			"displayName": "Session Count",
			"name": "sessionCount",
			"type": "number",
			"default": 0,
			"description": "Required. The number of sessions to be created in this batch call. The API may return fewer than the requested number of sessions. If a specific number of sessions are desired, the client can make additional calls to BatchCreateSessions (adjusting session_count as necessary).",
			"routing": {
				"send": {
					"property": "sessionCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Batch Create"
					]
				}
			}
		},
		{
			"displayName": "Session Template",
			"name": "sessionTemplate",
			"type": "json",
			"default": "{}",
			"description": "A session in the Cloud Spanner API.",
			"routing": {
				"send": {
					"property": "sessionTemplate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Batch Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Operations Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Operations Delete"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"description": "Used for optimistic concurrency control as a way to help prevent simultaneous deletes of an instance config from overwriting each other. If not empty, the API only deletes the instance config when the etag provided matches the current status of the requested instance config. Otherwise, deletes the instance config without checking the current status of the requested instance config.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "etag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Operations Delete"
					]
				}
			}
		},
		{
			"displayName": "Validate Only",
			"name": "validateOnly",
			"description": "An option to validate, but not actually execute, a request, and provide the same response.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "validateOnly",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Operations Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Operations List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation's parent resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Operations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "The standard list filter.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The standard list page size.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "The standard list page token.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Operations List"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The name of the database. Values are of the form `projects//instances//databases/`, where `` is as specified in the `CREATE DATABASE` statement. This name can be passed to other API methods to identify the database.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"description": "Required. The list of fields to update. Currently, only `enable_drop_protection` field can be updated.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateMask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. If exists, the time at which the database creation started.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Database Dialect",
			"name": "databaseDialect",
			"type": "options",
			"default": "DATABASE_DIALECT_UNSPECIFIED",
			"description": "Output only. The dialect of the Cloud Spanner Database.",
			"options": [
				{
					"name": "DATABASE DIALECT UNSPECIFIED",
					"value": "DATABASE_DIALECT_UNSPECIFIED"
				},
				{
					"name": "GOOGLE STANDARD SQL",
					"value": "GOOGLE_STANDARD_SQL"
				},
				{
					"name": "POSTGRESQL",
					"value": "POSTGRESQL"
				}
			],
			"routing": {
				"send": {
					"property": "databaseDialect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Default Leader",
			"name": "defaultLeader",
			"type": "string",
			"default": "",
			"description": "Output only. The read-write region which contains the database's leader replicas. This is the same as the value of default_leader database option set using DatabaseAdmin.CreateDatabase or DatabaseAdmin.UpdateDatabaseDdl. If not explicitly set, this is empty.",
			"routing": {
				"send": {
					"property": "defaultLeader",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Earliest Version Time",
			"name": "earliestVersionTime",
			"type": "string",
			"default": "",
			"description": "Output only. Earliest timestamp at which older versions of the data can be read. This value is continuously updated by Cloud Spanner and becomes stale the moment it is queried. If you are using this value to recover data, make sure to account for the time from the moment when the value is queried to the moment when you initiate the recovery.",
			"routing": {
				"send": {
					"property": "earliestVersionTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Enable Drop Protection",
			"name": "enableDropProtection",
			"type": "boolean",
			"default": true,
			"description": "Whether drop protection is enabled for this database. Defaults to false, if not set.",
			"routing": {
				"send": {
					"property": "enableDropProtection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Encryption Config",
			"name": "encryptionConfig",
			"type": "json",
			"default": "{}",
			"description": "Encryption configuration for a Cloud Spanner database.",
			"routing": {
				"send": {
					"property": "encryptionConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Encryption Info",
			"name": "encryptionInfo",
			"type": "json",
			"default": "[\n  {\n    \"encryptionStatus\": {\n      \"details\": [\n        null\n      ]\n    }\n  }\n]",
			"description": "Output only. For databases that are using customer managed encryption, this field contains the encryption information for the database, such as all Cloud KMS key versions that are in use. The `encryption_status' field inside of each `EncryptionInfo` is not populated. For databases that are using Google default or other types of encryption, this field is empty. This field is propagated lazily from the backend. There might be a delay from when a key version is being used and when it appears in this field.",
			"routing": {
				"send": {
					"property": "encryptionInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Required. The name of the database. Values are of the form `projects//instances//databases/`, where `` is as specified in the `CREATE DATABASE` statement. This name can be passed to other API methods to identify the database.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Reconciling",
			"name": "reconciling",
			"type": "boolean",
			"default": true,
			"description": "Output only. If true, the database is being updated. If false, there are no ongoing update operations for the database.",
			"routing": {
				"send": {
					"property": "reconciling",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Restore Info",
			"name": "restoreInfo",
			"type": "json",
			"default": "{\n  \"backupInfo\": {}\n}",
			"description": "Information about the database restore.",
			"routing": {
				"send": {
					"property": "restoreInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. The current database state.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "CREATING",
					"value": "CREATING"
				},
				{
					"name": "READY",
					"value": "READY"
				},
				{
					"name": "READY OPTIMIZING",
					"value": "READY_OPTIMIZING"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Version Retention Period",
			"name": "versionRetentionPeriod",
			"type": "string",
			"default": "",
			"description": "Output only. The period in which Cloud Spanner retains all versions of data for the database. This is the same as the value of version_retention_period database option set using UpdateDatabaseDdl. Defaults to 1 hour, if not set.",
			"routing": {
				"send": {
					"property": "versionRetentionPeriod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}/scans",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Get Scans"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The unique name of the scan containing the requested information, specific to the Database service implementing this interface.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Get Scans"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "endTime",
			"description": "The upper bound for the time range to retrieve Scan data for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "endTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Get Scans"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "startTime",
			"description": "These fields restrict the Database-specific information returned in the `Scan.data` field. If a `View` is provided that does not include the `Scan.data` field, these are ignored. This range of time must be entirely contained within the defined time range of the targeted scan. The lower bound for the time range to retrieve Scan data for.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "startTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Get Scans"
					]
				}
			}
		},
		{
			"displayName": "View",
			"name": "view",
			"description": "Specifies which parts of the Scan should be returned in the response. Note, if left unspecified, the FULL view is assumed.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Get Scans"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Operations Cancel"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource to be cancelled.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Operations Cancel"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/backupOperations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backup Operations List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The instance of the backup operations. Values are of the form `projects//instances/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backup Operations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "An expression that filters the list of returned backup operations. A filter expression consists of a field name, a comparison operator, and a value for filtering. The value must be a string, a number, or a boolean. The comparison operator must be one of: `<`, `>`, `<=`, `>=`, `!=`, `=`, or `:`. Colon `:` is the contains operator. Filter rules are not case sensitive. The following fields in the operation are eligible for filtering: * `name` - The name of the long-running operation * `done` - False if the operation is in progress, else true. * `metadata.@type` - the type of metadata. For example, the type string for CreateBackupMetadata is `type.googleapis.com/google.spanner.admin.database.v1.CreateBackupMetadata`. * `metadata.` - any field in metadata.value. `metadata.@type` must be specified first if filtering on metadata fields. * `error` - Error associated with the long-running operation. * `response.@type` - the type of response. * `response.` - any field in response.value. You can combine multiple expressions by enclosing each expression in parentheses. By default, expressions are combined with AND logic, but you can specify AND, OR, and NOT logic explicitly. Here are a few examples: * `done:true` - The operation is complete. * `(metadata.@type=type.googleapis.com/google.spanner.admin.database.v1.CreateBackupMetadata) AND` \\ `metadata.database:prod` - Returns operations where: * The operation's metadata type is CreateBackupMetadata. * The source database name of backup contains the string \"prod\". * `(metadata.@type=type.googleapis.com/google.spanner.admin.database.v1.CreateBackupMetadata) AND` \\ `(metadata.name:howl) AND` \\ `(metadata.progress.start_time < \\\"2018-03-28T14:50:00Z\\\") AND` \\ `(error:*)` - Returns operations where: * The operation's metadata type is CreateBackupMetadata. * The backup name contains the string \"howl\". * The operation started before 2018-03-28T14:50:00Z. * The operation resulted in an error. * `(metadata.@type=type.googleapis.com/google.spanner.admin.database.v1.CopyBackupMetadata) AND` \\ `(metadata.source_backup:test) AND` \\ `(metadata.progress.start_time < \\\"2022-01-18T14:50:00Z\\\") AND` \\ `(error:*)` - Returns operations where: * The operation's metadata type is CopyBackupMetadata. * The source backup name contains the string \"test\". * The operation started before 2022-01-18T14:50:00Z. * The operation resulted in an error. * `((metadata.@type=type.googleapis.com/google.spanner.admin.database.v1.CreateBackupMetadata) AND` \\ `(metadata.database:test_db)) OR` \\ `((metadata.@type=type.googleapis.com/google.spanner.admin.database.v1.CopyBackupMetadata) AND` \\ `(metadata.source_backup:test_bkp)) AND` \\ `(error:*)` - Returns operations where: * The operation's metadata matches either of criteria: * The operation's metadata type is CreateBackupMetadata AND the source database name of the backup contains the string \"test_db\" * The operation's metadata type is CopyBackupMetadata AND the source backup name contains the string \"test_bkp\" * The operation resulted in an error.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backup Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of operations to be returned in the response. If 0 or less, defaults to the server's maximum allowed page size.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backup Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "If non-empty, `page_token` should contain a next_page_token from a previous ListBackupOperationsResponse to the same `parent` and with the same `filter`.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backup Operations List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/backups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The instance to list backups from. Values are of the form `projects//instances/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "An expression that filters the list of returned backups. A filter expression consists of a field name, a comparison operator, and a value for filtering. The value must be a string, a number, or a boolean. The comparison operator must be one of: `<`, `>`, `<=`, `>=`, `!=`, `=`, or `:`. Colon `:` is the contains operator. Filter rules are not case sensitive. The following fields in the Backup are eligible for filtering: * `name` * `database` * `state` * `create_time` (and values are of the format YYYY-MM-DDTHH:MM:SSZ) * `expire_time` (and values are of the format YYYY-MM-DDTHH:MM:SSZ) * `version_time` (and values are of the format YYYY-MM-DDTHH:MM:SSZ) * `size_bytes` You can combine multiple expressions by enclosing each expression in parentheses. By default, expressions are combined with AND logic, but you can specify AND, OR, and NOT logic explicitly. Here are a few examples: * `name:Howl` - The backup's name contains the string \"howl\". * `database:prod` - The database's name contains the string \"prod\". * `state:CREATING` - The backup is pending creation. * `state:READY` - The backup is fully created and ready for use. * `(name:howl) AND (create_time < \\\"2018-03-28T14:50:00Z\\\")` - The backup name contains the string \"howl\" and `create_time` of the backup is before 2018-03-28T14:50:00Z. * `expire_time < \\\"2018-03-28T14:50:00Z\\\"` - The backup `expire_time` is before 2018-03-28T14:50:00Z. * `size_bytes > 10000000000` - The backup's size is greater than 10GB",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of backups to be returned in the response. If 0 or less, defaults to the server's maximum allowed page size.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "If non-empty, `page_token` should contain a next_page_token from a previous ListBackupsResponse to the same `parent` and with the same `filter`.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/backups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the instance in which the backup will be created. This must be the same instance that contains the database the backup will be created from. The backup will be stored in the location(s) specified in the instance configuration of this instance. Values are of the form `projects//instances/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Backup ID",
			"name": "backupId",
			"description": "Required. The id of the backup to be created. The `backup_id` appended to `parent` forms the full backup name of the form `projects//instances//backups/`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "backupId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Encryption Config Encryption Type",
			"name": "encryptionConfig-encryptionType",
			"description": "Required. The encryption type of the backup.",
			"default": "ENCRYPTION_TYPE_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "ENCRYPTION TYPE UNSPECIFIED",
					"value": "ENCRYPTION_TYPE_UNSPECIFIED"
				},
				{
					"name": "USE DATABASE ENCRYPTION",
					"value": "USE_DATABASE_ENCRYPTION"
				},
				{
					"name": "GOOGLE DEFAULT ENCRYPTION",
					"value": "GOOGLE_DEFAULT_ENCRYPTION"
				},
				{
					"name": "CUSTOMER MANAGED ENCRYPTION",
					"value": "CUSTOMER_MANAGED_ENCRYPTION"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "encryptionConfig.encryptionType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Encryption Config Kms Key Name",
			"name": "encryptionConfig-kmsKeyName",
			"description": "Optional. The Cloud KMS key that will be used to protect the backup. This field should be set only when encryption_type is `CUSTOMER_MANAGED_ENCRYPTION`. Values are of the form `projects//locations//keyRings//cryptoKeys/`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "encryptionConfig.kmsKeyName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time the CreateBackup request is received. If the request does not specify `version_time`, the `version_time` of the backup will be equivalent to the `create_time`.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"type": "string",
			"default": "",
			"description": "Required for the CreateBackup operation. Name of the database from which this backup was created. This needs to be in the same instance as the backup. Values are of the form `projects//instances//databases/`.",
			"routing": {
				"send": {
					"property": "database",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Database Dialect",
			"name": "databaseDialect",
			"type": "options",
			"default": "DATABASE_DIALECT_UNSPECIFIED",
			"description": "Output only. The database dialect information for the backup.",
			"options": [
				{
					"name": "DATABASE DIALECT UNSPECIFIED",
					"value": "DATABASE_DIALECT_UNSPECIFIED"
				},
				{
					"name": "GOOGLE STANDARD SQL",
					"value": "GOOGLE_STANDARD_SQL"
				},
				{
					"name": "POSTGRESQL",
					"value": "POSTGRESQL"
				}
			],
			"routing": {
				"send": {
					"property": "databaseDialect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Encryption Info",
			"name": "encryptionInfo",
			"type": "json",
			"default": "{\n  \"encryptionStatus\": {\n    \"details\": [\n      null\n    ]\n  }\n}",
			"description": "Encryption information for a Cloud Spanner database or backup.",
			"routing": {
				"send": {
					"property": "encryptionInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Expire Time",
			"name": "expireTime",
			"type": "string",
			"default": "",
			"description": "Required for the CreateBackup operation. The expiration time of the backup, with microseconds granularity that must be at least 6 hours and at most 366 days from the time the CreateBackup request is processed. Once the `expire_time` has passed, the backup is eligible to be automatically deleted by Cloud Spanner to free the resources used by the backup.",
			"routing": {
				"send": {
					"property": "expireTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Max Expire Time",
			"name": "maxExpireTime",
			"type": "string",
			"default": "",
			"description": "Output only. The max allowed expiration time of the backup, with microseconds granularity. A backup's expiration time can be configured in multiple APIs: CreateBackup, UpdateBackup, CopyBackup. When updating or copying an existing backup, the expiration time specified must be less than `Backup.max_expire_time`.",
			"routing": {
				"send": {
					"property": "maxExpireTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Output only for the CreateBackup operation. Required for the UpdateBackup operation. A globally unique identifier for the backup which cannot be changed. Values are of the form `projects//instances//backups/a-z*[a-z0-9]` The final segment of the name must be between 2 and 60 characters in length. The backup is stored in the location(s) specified in the instance configuration of the instance containing the backup, identified by the prefix of the backup name of the form `projects//instances/`.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Referencing Backups",
			"name": "referencingBackups",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Output only. The names of the destination backups being created by copying this source backup. The backup names are of the form `projects//instances//backups/`. Referencing backups may exist in different instances. The existence of any referencing backup prevents the backup from being deleted. When the copy operation is done (either successfully completed or cancelled or the destination backup is deleted), the reference to the backup is removed.",
			"routing": {
				"send": {
					"property": "referencingBackups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Referencing Databases",
			"name": "referencingDatabases",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Output only. The names of the restored databases that reference the backup. The database names are of the form `projects//instances//databases/`. Referencing databases may exist in different instances. The existence of any referencing database prevents the backup from being deleted. When a restored database from the backup enters the `READY` state, the reference to the backup is removed.",
			"routing": {
				"send": {
					"property": "referencingDatabases",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Size Bytes",
			"name": "sizeBytes",
			"type": "string",
			"default": "",
			"description": "Output only. Size of the backup in bytes.",
			"routing": {
				"send": {
					"property": "sizeBytes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "STATE_UNSPECIFIED",
			"description": "Output only. The current state of the backup.",
			"options": [
				{
					"name": "STATE UNSPECIFIED",
					"value": "STATE_UNSPECIFIED"
				},
				{
					"name": "CREATING",
					"value": "CREATING"
				},
				{
					"name": "READY",
					"value": "READY"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "Version Time",
			"name": "versionTime",
			"type": "string",
			"default": "",
			"description": "The backup will contain an externally consistent copy of the database at the timestamp specified by `version_time`. If `version_time` is not specified, the system will set `version_time` to the `create_time` of the backup.",
			"routing": {
				"send": {
					"property": "versionTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Create"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/backups:copy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Copy"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the destination instance that will contain the backup copy. Values are of the form: `projects//instances/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Copy"
					]
				}
			}
		},
		{
			"displayName": "Backup ID",
			"name": "backupId",
			"type": "string",
			"default": "",
			"description": "Required. The id of the backup copy. The `backup_id` appended to `parent` forms the full backup_uri of the form `projects//instances//backups/`.",
			"routing": {
				"send": {
					"property": "backupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Copy"
					]
				}
			}
		},
		{
			"displayName": "Encryption Config",
			"name": "encryptionConfig",
			"type": "json",
			"default": "{}",
			"description": "Encryption configuration for the copied backup.",
			"routing": {
				"send": {
					"property": "encryptionConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Copy"
					]
				}
			}
		},
		{
			"displayName": "Expire Time",
			"name": "expireTime",
			"type": "string",
			"default": "",
			"description": "Required. The expiration time of the backup in microsecond granularity. The expiration time must be at least 6 hours and at most 366 days from the `create_time` of the source backup. Once the `expire_time` has passed, the backup is eligible to be automatically deleted by Cloud Spanner to free the resources used by the backup.",
			"routing": {
				"send": {
					"property": "expireTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Copy"
					]
				}
			}
		},
		{
			"displayName": "Source Backup",
			"name": "sourceBackup",
			"type": "string",
			"default": "",
			"description": "Required. The source backup to be copied. The source backup needs to be in READY state for it to be copied. Once CopyBackup is in progress, the source backup cannot be deleted or cleaned up on expiration until CopyBackup is finished. Values are of the form: `projects//instances//backups/`.",
			"routing": {
				"send": {
					"property": "sourceBackup",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Backups Copy"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/databaseOperations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Database Operations List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The instance of the database operations. Values are of the form `projects//instances/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Database Operations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "An expression that filters the list of returned operations. A filter expression consists of a field name, a comparison operator, and a value for filtering. The value must be a string, a number, or a boolean. The comparison operator must be one of: `<`, `>`, `<=`, `>=`, `!=`, `=`, or `:`. Colon `:` is the contains operator. Filter rules are not case sensitive. The following fields in the Operation are eligible for filtering: * `name` - The name of the long-running operation * `done` - False if the operation is in progress, else true. * `metadata.@type` - the type of metadata. For example, the type string for RestoreDatabaseMetadata is `type.googleapis.com/google.spanner.admin.database.v1.RestoreDatabaseMetadata`. * `metadata.` - any field in metadata.value. `metadata.@type` must be specified first, if filtering on metadata fields. * `error` - Error associated with the long-running operation. * `response.@type` - the type of response. * `response.` - any field in response.value. You can combine multiple expressions by enclosing each expression in parentheses. By default, expressions are combined with AND logic. However, you can specify AND, OR, and NOT logic explicitly. Here are a few examples: * `done:true` - The operation is complete. * `(metadata.@type=type.googleapis.com/google.spanner.admin.database.v1.RestoreDatabaseMetadata) AND` \\ `(metadata.source_type:BACKUP) AND` \\ `(metadata.backup_info.backup:backup_howl) AND` \\ `(metadata.name:restored_howl) AND` \\ `(metadata.progress.start_time < \\\"2018-03-28T14:50:00Z\\\") AND` \\ `(error:*)` - Return operations where: * The operation's metadata type is RestoreDatabaseMetadata. * The database is restored from a backup. * The backup name contains \"backup_howl\". * The restored database's name contains \"restored_howl\". * The operation started before 2018-03-28T14:50:00Z. * The operation resulted in an error.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Database Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of operations to be returned in the response. If 0 or less, defaults to the server's maximum allowed page size.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Database Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "If non-empty, `page_token` should contain a next_page_token from a previous ListDatabaseOperationsResponse to the same `parent` and with the same `filter`.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Database Operations List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/databaseRoles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Database Roles List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The database whose roles should be listed. Values are of the form `projects//instances//databases/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Database Roles List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of database roles to be returned in the response. If 0 or less, defaults to the server's maximum allowed page size.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Database Roles List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "If non-empty, `page_token` should contain a next_page_token from a previous ListDatabaseRolesResponse.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Database Roles List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/databases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The instance whose databases should be listed. Values are of the form `projects//instances/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of databases to be returned in the response. If 0 or less, defaults to the server's maximum allowed page size.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "If non-empty, `page_token` should contain a next_page_token from a previous ListDatabasesResponse.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/databases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the instance that will serve the new database. Values are of the form `projects//instances/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Create"
					]
				}
			}
		},
		{
			"displayName": "Create Statement",
			"name": "createStatement",
			"type": "string",
			"default": "",
			"description": "Required. A `CREATE DATABASE` statement, which specifies the ID of the new database. The database ID must conform to the regular expression `a-z*[a-z0-9]` and be between 2 and 30 characters in length. If the database ID is a reserved word or if it contains a hyphen, the database ID must be enclosed in backticks (`` ` ``).",
			"routing": {
				"send": {
					"property": "createStatement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Create"
					]
				}
			}
		},
		{
			"displayName": "Database Dialect",
			"name": "databaseDialect",
			"type": "options",
			"default": "DATABASE_DIALECT_UNSPECIFIED",
			"description": "Optional. The dialect of the Cloud Spanner Database.",
			"options": [
				{
					"name": "DATABASE DIALECT UNSPECIFIED",
					"value": "DATABASE_DIALECT_UNSPECIFIED"
				},
				{
					"name": "GOOGLE STANDARD SQL",
					"value": "GOOGLE_STANDARD_SQL"
				},
				{
					"name": "POSTGRESQL",
					"value": "POSTGRESQL"
				}
			],
			"routing": {
				"send": {
					"property": "databaseDialect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Create"
					]
				}
			}
		},
		{
			"displayName": "Encryption Config",
			"name": "encryptionConfig",
			"type": "json",
			"default": "{}",
			"description": "Encryption configuration for a Cloud Spanner database.",
			"routing": {
				"send": {
					"property": "encryptionConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Create"
					]
				}
			}
		},
		{
			"displayName": "Extra Statements",
			"name": "extraStatements",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Optional. A list of DDL statements to run inside the newly created database. Statements can create tables, indexes, etc. These statements execute atomically with the creation of the database: if there is an error in any statement, the database is not created.",
			"routing": {
				"send": {
					"property": "extraStatements",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Create"
					]
				}
			}
		},
		{
			"displayName": "Proto Descriptors",
			"name": "protoDescriptors",
			"type": "string",
			"default": "",
			"description": "Optional. Proto descriptors used by CREATE/ALTER PROTO BUNDLE statements in 'extra_statements' above. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). To generate it, [install](https://grpc.io/docs/protoc-installation/) and run `protoc` with --include_imports and --descriptor_set_out. For example, to generate for moon/shot/app.proto, run \"\"\" $protoc --proto_path=/app_path --proto_path=/lib_path \\ --include_imports \\ --descriptor_set_out=descriptors.data \\ moon/shot/app.proto \"\"\" For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).",
			"routing": {
				"send": {
					"property": "protoDescriptors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Create"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/databases:restore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Restore"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the instance in which to create the restored database. This instance must be in the same project and have the same instance configuration as the instance containing the source backup. Values are of the form `projects//instances/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Restore"
					]
				}
			}
		},
		{
			"displayName": "Backup",
			"name": "backup",
			"type": "string",
			"default": "",
			"description": "Name of the backup from which to restore. Values are of the form `projects//instances//backups/`.",
			"routing": {
				"send": {
					"property": "backup",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Restore"
					]
				}
			}
		},
		{
			"displayName": "Database ID",
			"name": "databaseId",
			"type": "string",
			"default": "",
			"description": "Required. The id of the database to create and restore to. This database must not already exist. The `database_id` appended to `parent` forms the full database name of the form `projects//instances//databases/`.",
			"routing": {
				"send": {
					"property": "databaseId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Restore"
					]
				}
			}
		},
		{
			"displayName": "Encryption Config",
			"name": "encryptionConfig",
			"type": "json",
			"default": "{}",
			"description": "Encryption configuration for the restored database.",
			"routing": {
				"send": {
					"property": "encryptionConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Restore"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/instanceConfigOperations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Config Operations List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The project of the instance config operations. Values are of the form `projects/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Config Operations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "An expression that filters the list of returned operations. A filter expression consists of a field name, a comparison operator, and a value for filtering. The value must be a string, a number, or a boolean. The comparison operator must be one of: `<`, `>`, `<=`, `>=`, `!=`, `=`, or `:`. Colon `:` is the contains operator. Filter rules are not case sensitive. The following fields in the Operation are eligible for filtering: * `name` - The name of the long-running operation * `done` - False if the operation is in progress, else true. * `metadata.@type` - the type of metadata. For example, the type string for CreateInstanceConfigMetadata is `type.googleapis.com/google.spanner.admin.instance.v1.CreateInstanceConfigMetadata`. * `metadata.` - any field in metadata.value. `metadata.@type` must be specified first, if filtering on metadata fields. * `error` - Error associated with the long-running operation. * `response.@type` - the type of response. * `response.` - any field in response.value. You can combine multiple expressions by enclosing each expression in parentheses. By default, expressions are combined with AND logic. However, you can specify AND, OR, and NOT logic explicitly. Here are a few examples: * `done:true` - The operation is complete. * `(metadata.@type=` \\ `type.googleapis.com/google.spanner.admin.instance.v1.CreateInstanceConfigMetadata) AND` \\ `(metadata.instance_config.name:custom-config) AND` \\ `(metadata.progress.start_time < \\\"2021-03-28T14:50:00Z\\\") AND` \\ `(error:*)` - Return operations where: * The operation's metadata type is CreateInstanceConfigMetadata. * The instance config name contains \"custom-config\". * The operation started before 2021-03-28T14:50:00Z. * The operation resulted in an error.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Config Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of operations to be returned in the response. If 0 or less, defaults to the server's maximum allowed page size.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Config Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "If non-empty, `page_token` should contain a next_page_token from a previous ListInstanceConfigOperationsResponse to the same `parent` and with the same `filter`.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Config Operations List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/instanceConfigs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Configs List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the project for which a list of supported instance configurations is requested. Values are of the form `projects/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Configs List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of instance configurations to be returned in the response. If 0 or less, defaults to the server's maximum allowed page size.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Configs List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "If non-empty, `page_token` should contain a next_page_token from a previous ListInstanceConfigsResponse.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Configs List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/instanceConfigs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Configs Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the project in which to create the instance config. Values are of the form `projects/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Configs Create"
					]
				}
			}
		},
		{
			"displayName": "Instance Config",
			"name": "instanceConfig",
			"type": "json",
			"default": "{\n  \"leaderOptions\": [\n    null\n  ],\n  \"optionalReplicas\": [\n    {}\n  ],\n  \"replicas\": [\n    {}\n  ]\n}",
			"description": "A possible configuration for a Cloud Spanner instance. Configurations define the geographic placement of nodes and their replication.",
			"routing": {
				"send": {
					"property": "instanceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Configs Create"
					]
				}
			}
		},
		{
			"displayName": "Instance Config ID",
			"name": "instanceConfigId",
			"type": "string",
			"default": "",
			"description": "Required. The ID of the instance config to create. Valid identifiers are of the form `custom-[-a-z0-9]*[a-z0-9]` and must be between 2 and 64 characters in length. The `custom-` prefix is required to avoid name conflicts with Google managed configurations.",
			"routing": {
				"send": {
					"property": "instanceConfigId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Configs Create"
					]
				}
			}
		},
		{
			"displayName": "Validate Only",
			"name": "validateOnly",
			"type": "boolean",
			"default": true,
			"description": "An option to validate, but not actually execute, a request, and provide the same response.",
			"routing": {
				"send": {
					"property": "validateOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instance Configs Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/instances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the project for which a list of instances is requested. Values are of the form `projects/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "An expression for filtering the results of the request. Filter rules are case insensitive. The fields eligible for filtering are: * `name` * `display_name` * `labels.key` where key is the name of a label Some examples of using filters are: * `name:*` --> The instance has a name. * `name:Howl` --> The instance's name contains the string \"howl\". * `name:HOWL` --> Equivalent to above. * `NAME:howl` --> Equivalent to above. * `labels.env:*` --> The instance has the label \"env\". * `labels.env:dev` --> The instance has the label \"env\" and the value of the label contains the string \"dev\". * `name:howl labels.env:dev` --> The instance's name contains \"howl\" and it has the label \"env\" with its value containing \"dev\".",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances List"
					]
				}
			}
		},
		{
			"displayName": "Instance Deadline",
			"name": "instanceDeadline",
			"description": "Deadline used while retrieving metadata for instances. Instances whose metadata cannot be retrieved within this deadline will be added to unreachable in ListInstancesResponse.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "instanceDeadline",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Number of instances to be returned in the response. If 0 or less, defaults to the server's maximum allowed page size.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "If non-empty, `page_token` should contain a next_page_token from a previous ListInstancesResponse.",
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
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{parent}/instances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The name of the project in which to create the instance. Values are of the form `projects/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"type": "json",
			"default": "{\n  \"endpointUris\": [\n    null\n  ],\n  \"freeInstanceMetadata\": {}\n}",
			"description": "An isolated set of Cloud Spanner resources on which databases can be hosted.",
			"routing": {
				"send": {
					"property": "instance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instanceId",
			"type": "string",
			"default": "",
			"description": "Required. The ID of the instance to create. Valid identifiers are of the form `a-z*[a-z0-9]` and must be between 2 and 64 characters in length.",
			"routing": {
				"send": {
					"property": "instanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Create"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{resource}:getIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The Cloud Spanner resource for which the policy is being retrieved. The format is `projects//instances/` for instance resources and `projects//instances//databases/` for database resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Options",
			"name": "options",
			"type": "json",
			"default": "{}",
			"description": "Encapsulates settings provided to GetIamPolicy.",
			"routing": {
				"send": {
					"property": "options",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{resource}:setIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The Cloud Spanner resource for which the policy is being set. The format is `projects//instances/` for instance resources and `projects//instances//databases/` for databases resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy",
			"name": "policy",
			"type": "json",
			"default": "{\n  \"bindings\": [\n    {\n      \"condition\": {},\n      \"members\": [\n        null\n      ]\n    }\n  ]\n}",
			"description": "An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { \"bindings\": [ { \"role\": \"roles/resourcemanager.organizationAdmin\", \"members\": [ \"user:mike@example.com\", \"group:admins@example.com\", \"domain:google.com\", \"serviceAccount:my-project-id@appspot.gserviceaccount.com\" ] }, { \"role\": \"roles/resourcemanager.organizationViewer\", \"members\": [ \"user:eve@example.com\" ], \"condition\": { \"title\": \"expirable access\", \"description\": \"Does not grant access after Sep 2020\", \"expression\": \"request.time < timestamp('2020-10-01T00:00:00.000Z')\", } } ], \"etag\": \"BwWWja0YfJA=\", \"version\": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp('2020-10-01T00:00:00.000Z') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).",
			"routing": {
				"send": {
					"property": "policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{resource}:testIamPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Database Roles Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The Cloud Spanner resource for which permissions are being tested. The format is `projects//instances/` for instance resources and `projects//instances//databases/` for database resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Database Roles Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "REQUIRED: The set of permissions to check for 'resource'. Permissions with wildcards (such as '*', 'spanner.*', 'spanner.instances.*') are not allowed.",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Database Roles Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{session}:beginTransaction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Begin Transaction"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "session",
			"required": true,
			"description": "Required. The session in which the transaction runs.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Begin Transaction"
					]
				}
			}
		},
		{
			"displayName": "Options",
			"name": "options",
			"type": "json",
			"default": "{\n  \"partitionedDml\": {},\n  \"readOnly\": {},\n  \"readWrite\": {}\n}",
			"description": "Transactions: Each session can have at most one active transaction at a time (note that standalone reads and queries use a transaction internally and do count towards the one transaction limit). After the active transaction is completed, the session can immediately be re-used for the next transaction. It is not necessary to create a new session for each transaction. Transaction modes: Cloud Spanner supports three transaction modes: 1. Locking read-write. This type of transaction is the only way to write data into Cloud Spanner. These transactions rely on pessimistic locking and, if necessary, two-phase commit. Locking read-write transactions may abort, requiring the application to retry. 2. Snapshot read-only. Snapshot read-only transactions provide guaranteed consistency across several reads, but do not allow writes. Snapshot read-only transactions can be configured to read at timestamps in the past, or configured to perform a strong read (where Spanner will select a timestamp such that the read is guaranteed to see the effects of all transactions that have committed before the start of the read). Snapshot read-only transactions do not need to be committed. Queries on change streams must be performed with the snapshot read-only transaction mode, specifying a strong read. Please see TransactionOptions.ReadOnly.strong for more details. 3. Partitioned DML. This type of transaction is used to execute a single Partitioned DML statement. Partitioned DML partitions the key space and runs the DML statement over each partition in parallel using separate, internal transactions that commit independently. Partitioned DML transactions do not need to be committed. For transactions that only read, snapshot read-only transactions provide simpler semantics and are almost always faster. In particular, read-only transactions do not take locks, so they do not conflict with read-write transactions. As a consequence of not taking locks, they also do not abort, so retry loops are not needed. Transactions may only read-write data in a single database. They may, however, read-write data in different tables within that database. Locking read-write transactions: Locking transactions may be used to atomically read-modify-write data anywhere in a database. This type of transaction is externally consistent. Clients should attempt to minimize the amount of time a transaction is active. Faster transactions commit with higher probability and cause less contention. Cloud Spanner attempts to keep read locks active as long as the transaction continues to do reads, and the transaction has not been terminated by Commit or Rollback. Long periods of inactivity at the client may cause Cloud Spanner to release a transaction's locks and abort it. Conceptually, a read-write transaction consists of zero or more reads or SQL statements followed by Commit. At any time before Commit, the client can send a Rollback request to abort the transaction. Semantics: Cloud Spanner can commit the transaction if all read locks it acquired are still valid at commit time, and it is able to acquire write locks for all writes. Cloud Spanner can abort the transaction for any reason. If a commit attempt returns `ABORTED`, Cloud Spanner guarantees that the transaction has not modified any user data in Cloud Spanner. Unless the transaction commits, Cloud Spanner makes no guarantees about how long the transaction's locks were held for. It is an error to use Cloud Spanner locks for any sort of mutual exclusion other than between Cloud Spanner transactions themselves. Retrying aborted transactions: When a transaction aborts, the application can choose to retry the whole transaction again. To maximize the chances of successfully committing the retry, the client should execute the retry in the same session as the original attempt. The original session's lock priority increases with each consecutive abort, meaning that each attempt has a slightly better chance of success than the previous. Under some circumstances (for example, many transactions attempting to modify the same row(s)), a transaction can abort many times in a short period before successfully committing. Thus, it is not a good idea to cap the number of retries a transaction can attempt; instead, it is better to limit the total amount of time spent retrying. Idle transactions: A transaction is considered idle if it has no outstanding reads or SQL queries and has not started a read or SQL query within the last 10 seconds. Idle transactions can be aborted by Cloud Spanner so that they don't hold on to locks indefinitely. If an idle transaction is aborted, the commit will fail with error `ABORTED`. If this behavior is undesirable, periodically executing a simple SQL query in the transaction (for example, `SELECT 1`) prevents the transaction from becoming idle. Snapshot read-only transactions: Snapshot read-only transactions provides a simpler method than locking read-write transactions for doing several consistent reads. However, this type of transaction does not support writes. Snapshot transactions do not take locks. Instead, they work by choosing a Cloud Spanner timestamp, then executing all reads at that timestamp. Since they do not acquire locks, they do not block concurrent read-write transactions. Unlike locking read-write transactions, snapshot read-only transactions never abort. They can fail if the chosen read timestamp is garbage collected; however, the default garbage collection policy is generous enough that most applications do not need to worry about this in practice. Snapshot read-only transactions do not need to call Commit or Rollback (and in fact are not permitted to do so). To execute a snapshot transaction, the client specifies a timestamp bound, which tells Cloud Spanner how to choose a read timestamp. The types of timestamp bound are: - Strong (the default). - Bounded staleness. - Exact staleness. If the Cloud Spanner database to be read is geographically distributed, stale read-only transactions can execute more quickly than strong or read-write transactions, because they are able to execute far from the leader replica. Each type of timestamp bound is discussed in detail below. Strong: Strong reads are guaranteed to see the effects of all transactions that have committed before the start of the read. Furthermore, all rows yielded by a single read are consistent with each other -- if any part of the read observes a transaction, all parts of the read see the transaction. Strong reads are not repeatable: two consecutive strong read-only transactions might return inconsistent results if there are concurrent writes. If consistency across reads is required, the reads should be executed within a transaction or at an exact read timestamp. Queries on change streams (see below for more details) must also specify the strong read timestamp bound. See TransactionOptions.ReadOnly.strong. Exact staleness: These timestamp bounds execute reads at a user-specified timestamp. Reads at a timestamp are guaranteed to see a consistent prefix of the global transaction history: they observe modifications done by all transactions with a commit timestamp less than or equal to the read timestamp, and observe none of the modifications done by transactions with a larger commit timestamp. They will block until all conflicting transactions that may be assigned commit timestamps <= the read timestamp have finished. The timestamp can either be expressed as an absolute Cloud Spanner commit timestamp or a staleness relative to the current time. These modes do not require a \"negotiation phase\" to pick a timestamp. As a result, they execute slightly faster than the equivalent boundedly stale concurrency modes. On the other hand, boundedly stale reads usually return fresher results. See TransactionOptions.ReadOnly.read_timestamp and TransactionOptions.ReadOnly.exact_staleness. Bounded staleness: Bounded staleness modes allow Cloud Spanner to pick the read timestamp, subject to a user-provided staleness bound. Cloud Spanner chooses the newest timestamp within the staleness bound that allows execution of the reads at the closest available replica without blocking. All rows yielded are consistent with each other -- if any part of the read observes a transaction, all parts of the read see the transaction. Boundedly stale reads are not repeatable: two stale reads, even if they use the same staleness bound, can execute at different timestamps and thus return inconsistent results. Boundedly stale reads execute in two phases: the first phase negotiates a timestamp among all replicas needed to serve the read. In the second phase, reads are executed at the negotiated timestamp. As a result of the two phase execution, bounded staleness reads are usually a little slower than comparable exact staleness reads. However, they are typically able to return fresher results, and are more likely to execute at the closest replica. Because the timestamp negotiation requires up-front knowledge of which rows will be read, it can only be used with single-use read-only transactions. See TransactionOptions.ReadOnly.max_staleness and TransactionOptions.ReadOnly.min_read_timestamp. Old read timestamps and garbage collection: Cloud Spanner continuously garbage collects deleted and overwritten data in the background to reclaim storage space. This process is known as \"version GC\". By default, version GC reclaims versions after they are one hour old. Because of this, Cloud Spanner cannot perform reads at read timestamps more than one hour in the past. This restriction also applies to in-progress reads and/or SQL queries whose timestamp become too old while executing. Reads and SQL queries with too-old read timestamps fail with the error `FAILED_PRECONDITION`. You can configure and extend the `VERSION_RETENTION_PERIOD` of a database up to a period as long as one week, which allows Cloud Spanner to perform reads up to one week in the past. Querying change Streams: A Change Stream is a schema object that can be configured to watch data changes on the entire database, a set of tables, or a set of columns in a database. When a change stream is created, Spanner automatically defines a corresponding SQL Table-Valued Function (TVF) that can be used to query the change records in the associated change stream using the ExecuteStreamingSql API. The name of the TVF for a change stream is generated from the name of the change stream: READ_. All queries on change stream TVFs must be executed using the ExecuteStreamingSql API with a single-use read-only transaction with a strong read-only timestamp_bound. The change stream TVF allows users to specify the start_timestamp and end_timestamp for the time range of interest. All change records within the retention period is accessible using the strong read-only timestamp_bound. All other TransactionOptions are invalid for change stream queries. In addition, if TransactionOptions.read_only.return_read_timestamp is set to true, a special value of 2^63 - 2 will be returned in the Transaction message that describes the transaction, instead of a valid read timestamp. This special value should be discarded and not used for any subsequent queries. Please see https://cloud.google.com/spanner/docs/change-streams for more details on how to query the change stream TVFs. Partitioned DML transactions: Partitioned DML transactions are used to execute DML statements with a different execution strategy that provides different, and often better, scalability properties for large, table-wide operations than DML in a ReadWrite transaction. Smaller scoped statements, such as an OLTP workload, should prefer using ReadWrite transactions. Partitioned DML partitions the keyspace and runs the DML statement on each partition in separate, internal transactions. These transactions commit automatically when complete, and run independently from one another. To reduce lock contention, this execution strategy only acquires read locks on rows that match the WHERE clause of the statement. Additionally, the smaller per-partition transactions hold locks for less time. That said, Partitioned DML is not a drop-in replacement for standard DML used in ReadWrite transactions. - The DML statement must be fully-partitionable. Specifically, the statement must be expressible as the union of many statements which each access only a single row of the table. - The statement is not applied atomically to all rows of the table. Rather, the statement is applied atomically to partitions of the table, in independent transactions. Secondary index rows are updated atomically with the base table rows. - Partitioned DML does not guarantee exactly-once execution semantics against a partition. The statement will be applied at least once to each partition. It is strongly recommended that the DML statement should be idempotent to avoid unexpected results. For instance, it is potentially dangerous to run a statement such as `UPDATE table SET column = column + 1` as it could be run multiple times against some rows. - The partitions are committed automatically - there is no support for Commit or Rollback. If the call returns an error, or if the client issuing the ExecuteSql call dies, it is possible that some rows had the statement executed on them successfully. It is also possible that statement was never executed against other rows. - Partitioned DML transactions may only contain the execution of a single DML statement via ExecuteSql or ExecuteStreamingSql. - If any error is encountered during the execution of the partitioned DML operation (for instance, a UNIQUE INDEX violation, division by zero, or a value that cannot be stored due to schema constraints), then the operation is stopped at that point and an error is returned. It is possible that at this point, some partitions have been committed (or even committed multiple times), and other partitions have not been run at all. Given the above, Partitioned DML is good fit for large, database-wide, operations that are idempotent, such as deleting old rows from a very large table.",
			"routing": {
				"send": {
					"property": "options",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Begin Transaction"
					]
				}
			}
		},
		{
			"displayName": "Request Options",
			"name": "requestOptions",
			"type": "json",
			"default": "{}",
			"description": "Common request options for various APIs.",
			"routing": {
				"send": {
					"property": "requestOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Begin Transaction"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{session}:commit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Commit"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "session",
			"required": true,
			"description": "Required. The session in which the transaction to be committed is running.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Commit"
					]
				}
			}
		},
		{
			"displayName": "Mutations",
			"name": "mutations",
			"type": "json",
			"default": "[\n  {\n    \"delete\": {\n      \"keySet\": {\n        \"keys\": [\n          [\n            null\n          ]\n        ],\n        \"ranges\": [\n          {\n            \"endClosed\": [\n              null\n            ],\n            \"endOpen\": [\n              null\n            ],\n            \"startClosed\": [\n              null\n            ],\n            \"startOpen\": [\n              null\n            ]\n          }\n        ]\n      }\n    },\n    \"insert\": {\n      \"columns\": [\n        null\n      ],\n      \"values\": [\n        [\n          null\n        ]\n      ]\n    },\n    \"insertOrUpdate\": {},\n    \"replace\": {},\n    \"update\": {}\n  }\n]",
			"description": "The mutations to be executed when this transaction commits. All mutations are applied atomically, in the order they appear in this list.",
			"routing": {
				"send": {
					"property": "mutations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Commit"
					]
				}
			}
		},
		{
			"displayName": "Request Options",
			"name": "requestOptions",
			"type": "json",
			"default": "{}",
			"description": "Common request options for various APIs.",
			"routing": {
				"send": {
					"property": "requestOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Commit"
					]
				}
			}
		},
		{
			"displayName": "Return Commit Stats",
			"name": "returnCommitStats",
			"type": "boolean",
			"default": true,
			"description": "If `true`, then statistics related to the transaction will be included in the CommitResponse. Default value is `false`.",
			"routing": {
				"send": {
					"property": "returnCommitStats",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Commit"
					]
				}
			}
		},
		{
			"displayName": "Single Use Transaction",
			"name": "singleUseTransaction",
			"type": "json",
			"default": "{\n  \"partitionedDml\": {},\n  \"readOnly\": {},\n  \"readWrite\": {}\n}",
			"description": "Transactions: Each session can have at most one active transaction at a time (note that standalone reads and queries use a transaction internally and do count towards the one transaction limit). After the active transaction is completed, the session can immediately be re-used for the next transaction. It is not necessary to create a new session for each transaction. Transaction modes: Cloud Spanner supports three transaction modes: 1. Locking read-write. This type of transaction is the only way to write data into Cloud Spanner. These transactions rely on pessimistic locking and, if necessary, two-phase commit. Locking read-write transactions may abort, requiring the application to retry. 2. Snapshot read-only. Snapshot read-only transactions provide guaranteed consistency across several reads, but do not allow writes. Snapshot read-only transactions can be configured to read at timestamps in the past, or configured to perform a strong read (where Spanner will select a timestamp such that the read is guaranteed to see the effects of all transactions that have committed before the start of the read). Snapshot read-only transactions do not need to be committed. Queries on change streams must be performed with the snapshot read-only transaction mode, specifying a strong read. Please see TransactionOptions.ReadOnly.strong for more details. 3. Partitioned DML. This type of transaction is used to execute a single Partitioned DML statement. Partitioned DML partitions the key space and runs the DML statement over each partition in parallel using separate, internal transactions that commit independently. Partitioned DML transactions do not need to be committed. For transactions that only read, snapshot read-only transactions provide simpler semantics and are almost always faster. In particular, read-only transactions do not take locks, so they do not conflict with read-write transactions. As a consequence of not taking locks, they also do not abort, so retry loops are not needed. Transactions may only read-write data in a single database. They may, however, read-write data in different tables within that database. Locking read-write transactions: Locking transactions may be used to atomically read-modify-write data anywhere in a database. This type of transaction is externally consistent. Clients should attempt to minimize the amount of time a transaction is active. Faster transactions commit with higher probability and cause less contention. Cloud Spanner attempts to keep read locks active as long as the transaction continues to do reads, and the transaction has not been terminated by Commit or Rollback. Long periods of inactivity at the client may cause Cloud Spanner to release a transaction's locks and abort it. Conceptually, a read-write transaction consists of zero or more reads or SQL statements followed by Commit. At any time before Commit, the client can send a Rollback request to abort the transaction. Semantics: Cloud Spanner can commit the transaction if all read locks it acquired are still valid at commit time, and it is able to acquire write locks for all writes. Cloud Spanner can abort the transaction for any reason. If a commit attempt returns `ABORTED`, Cloud Spanner guarantees that the transaction has not modified any user data in Cloud Spanner. Unless the transaction commits, Cloud Spanner makes no guarantees about how long the transaction's locks were held for. It is an error to use Cloud Spanner locks for any sort of mutual exclusion other than between Cloud Spanner transactions themselves. Retrying aborted transactions: When a transaction aborts, the application can choose to retry the whole transaction again. To maximize the chances of successfully committing the retry, the client should execute the retry in the same session as the original attempt. The original session's lock priority increases with each consecutive abort, meaning that each attempt has a slightly better chance of success than the previous. Under some circumstances (for example, many transactions attempting to modify the same row(s)), a transaction can abort many times in a short period before successfully committing. Thus, it is not a good idea to cap the number of retries a transaction can attempt; instead, it is better to limit the total amount of time spent retrying. Idle transactions: A transaction is considered idle if it has no outstanding reads or SQL queries and has not started a read or SQL query within the last 10 seconds. Idle transactions can be aborted by Cloud Spanner so that they don't hold on to locks indefinitely. If an idle transaction is aborted, the commit will fail with error `ABORTED`. If this behavior is undesirable, periodically executing a simple SQL query in the transaction (for example, `SELECT 1`) prevents the transaction from becoming idle. Snapshot read-only transactions: Snapshot read-only transactions provides a simpler method than locking read-write transactions for doing several consistent reads. However, this type of transaction does not support writes. Snapshot transactions do not take locks. Instead, they work by choosing a Cloud Spanner timestamp, then executing all reads at that timestamp. Since they do not acquire locks, they do not block concurrent read-write transactions. Unlike locking read-write transactions, snapshot read-only transactions never abort. They can fail if the chosen read timestamp is garbage collected; however, the default garbage collection policy is generous enough that most applications do not need to worry about this in practice. Snapshot read-only transactions do not need to call Commit or Rollback (and in fact are not permitted to do so). To execute a snapshot transaction, the client specifies a timestamp bound, which tells Cloud Spanner how to choose a read timestamp. The types of timestamp bound are: - Strong (the default). - Bounded staleness. - Exact staleness. If the Cloud Spanner database to be read is geographically distributed, stale read-only transactions can execute more quickly than strong or read-write transactions, because they are able to execute far from the leader replica. Each type of timestamp bound is discussed in detail below. Strong: Strong reads are guaranteed to see the effects of all transactions that have committed before the start of the read. Furthermore, all rows yielded by a single read are consistent with each other -- if any part of the read observes a transaction, all parts of the read see the transaction. Strong reads are not repeatable: two consecutive strong read-only transactions might return inconsistent results if there are concurrent writes. If consistency across reads is required, the reads should be executed within a transaction or at an exact read timestamp. Queries on change streams (see below for more details) must also specify the strong read timestamp bound. See TransactionOptions.ReadOnly.strong. Exact staleness: These timestamp bounds execute reads at a user-specified timestamp. Reads at a timestamp are guaranteed to see a consistent prefix of the global transaction history: they observe modifications done by all transactions with a commit timestamp less than or equal to the read timestamp, and observe none of the modifications done by transactions with a larger commit timestamp. They will block until all conflicting transactions that may be assigned commit timestamps <= the read timestamp have finished. The timestamp can either be expressed as an absolute Cloud Spanner commit timestamp or a staleness relative to the current time. These modes do not require a \"negotiation phase\" to pick a timestamp. As a result, they execute slightly faster than the equivalent boundedly stale concurrency modes. On the other hand, boundedly stale reads usually return fresher results. See TransactionOptions.ReadOnly.read_timestamp and TransactionOptions.ReadOnly.exact_staleness. Bounded staleness: Bounded staleness modes allow Cloud Spanner to pick the read timestamp, subject to a user-provided staleness bound. Cloud Spanner chooses the newest timestamp within the staleness bound that allows execution of the reads at the closest available replica without blocking. All rows yielded are consistent with each other -- if any part of the read observes a transaction, all parts of the read see the transaction. Boundedly stale reads are not repeatable: two stale reads, even if they use the same staleness bound, can execute at different timestamps and thus return inconsistent results. Boundedly stale reads execute in two phases: the first phase negotiates a timestamp among all replicas needed to serve the read. In the second phase, reads are executed at the negotiated timestamp. As a result of the two phase execution, bounded staleness reads are usually a little slower than comparable exact staleness reads. However, they are typically able to return fresher results, and are more likely to execute at the closest replica. Because the timestamp negotiation requires up-front knowledge of which rows will be read, it can only be used with single-use read-only transactions. See TransactionOptions.ReadOnly.max_staleness and TransactionOptions.ReadOnly.min_read_timestamp. Old read timestamps and garbage collection: Cloud Spanner continuously garbage collects deleted and overwritten data in the background to reclaim storage space. This process is known as \"version GC\". By default, version GC reclaims versions after they are one hour old. Because of this, Cloud Spanner cannot perform reads at read timestamps more than one hour in the past. This restriction also applies to in-progress reads and/or SQL queries whose timestamp become too old while executing. Reads and SQL queries with too-old read timestamps fail with the error `FAILED_PRECONDITION`. You can configure and extend the `VERSION_RETENTION_PERIOD` of a database up to a period as long as one week, which allows Cloud Spanner to perform reads up to one week in the past. Querying change Streams: A Change Stream is a schema object that can be configured to watch data changes on the entire database, a set of tables, or a set of columns in a database. When a change stream is created, Spanner automatically defines a corresponding SQL Table-Valued Function (TVF) that can be used to query the change records in the associated change stream using the ExecuteStreamingSql API. The name of the TVF for a change stream is generated from the name of the change stream: READ_. All queries on change stream TVFs must be executed using the ExecuteStreamingSql API with a single-use read-only transaction with a strong read-only timestamp_bound. The change stream TVF allows users to specify the start_timestamp and end_timestamp for the time range of interest. All change records within the retention period is accessible using the strong read-only timestamp_bound. All other TransactionOptions are invalid for change stream queries. In addition, if TransactionOptions.read_only.return_read_timestamp is set to true, a special value of 2^63 - 2 will be returned in the Transaction message that describes the transaction, instead of a valid read timestamp. This special value should be discarded and not used for any subsequent queries. Please see https://cloud.google.com/spanner/docs/change-streams for more details on how to query the change stream TVFs. Partitioned DML transactions: Partitioned DML transactions are used to execute DML statements with a different execution strategy that provides different, and often better, scalability properties for large, table-wide operations than DML in a ReadWrite transaction. Smaller scoped statements, such as an OLTP workload, should prefer using ReadWrite transactions. Partitioned DML partitions the keyspace and runs the DML statement on each partition in separate, internal transactions. These transactions commit automatically when complete, and run independently from one another. To reduce lock contention, this execution strategy only acquires read locks on rows that match the WHERE clause of the statement. Additionally, the smaller per-partition transactions hold locks for less time. That said, Partitioned DML is not a drop-in replacement for standard DML used in ReadWrite transactions. - The DML statement must be fully-partitionable. Specifically, the statement must be expressible as the union of many statements which each access only a single row of the table. - The statement is not applied atomically to all rows of the table. Rather, the statement is applied atomically to partitions of the table, in independent transactions. Secondary index rows are updated atomically with the base table rows. - Partitioned DML does not guarantee exactly-once execution semantics against a partition. The statement will be applied at least once to each partition. It is strongly recommended that the DML statement should be idempotent to avoid unexpected results. For instance, it is potentially dangerous to run a statement such as `UPDATE table SET column = column + 1` as it could be run multiple times against some rows. - The partitions are committed automatically - there is no support for Commit or Rollback. If the call returns an error, or if the client issuing the ExecuteSql call dies, it is possible that some rows had the statement executed on them successfully. It is also possible that statement was never executed against other rows. - Partitioned DML transactions may only contain the execution of a single DML statement via ExecuteSql or ExecuteStreamingSql. - If any error is encountered during the execution of the partitioned DML operation (for instance, a UNIQUE INDEX violation, division by zero, or a value that cannot be stored due to schema constraints), then the operation is stopped at that point and an error is returned. It is possible that at this point, some partitions have been committed (or even committed multiple times), and other partitions have not been run at all. Given the above, Partitioned DML is good fit for large, database-wide, operations that are idempotent, such as deleting old rows from a very large table.",
			"routing": {
				"send": {
					"property": "singleUseTransaction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Commit"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "transactionId",
			"type": "string",
			"default": "",
			"description": "Commit a previously-started transaction.",
			"routing": {
				"send": {
					"property": "transactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Commit"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{session}:executeBatchDml",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Batch Dml"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "session",
			"required": true,
			"description": "Required. The session in which the DML statements should be performed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Batch Dml"
					]
				}
			}
		},
		{
			"displayName": "Request Options",
			"name": "requestOptions",
			"type": "json",
			"default": "{}",
			"description": "Common request options for various APIs.",
			"routing": {
				"send": {
					"property": "requestOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Batch Dml"
					]
				}
			}
		},
		{
			"displayName": "Seqno",
			"name": "seqno",
			"type": "string",
			"default": "",
			"description": "Required. A per-transaction sequence number used to identify this request. This field makes each request idempotent such that if the request is received multiple times, at most one will succeed. The sequence number must be monotonically increasing within the transaction. If a request arrives for the first time with an out-of-order sequence number, the transaction may be aborted. Replays of previously handled requests will yield the same response as the first execution.",
			"routing": {
				"send": {
					"property": "seqno",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Batch Dml"
					]
				}
			}
		},
		{
			"displayName": "Statements",
			"name": "statements",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Required. The list of statements to execute in this batch. Statements are executed serially, such that the effects of statement `i` are visible to statement `i+1`. Each statement must be a DML statement. Execution stops at the first failed statement; the remaining statements are not executed. Callers must provide at least one statement.",
			"routing": {
				"send": {
					"property": "statements",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Batch Dml"
					]
				}
			}
		},
		{
			"displayName": "Transaction",
			"name": "transaction",
			"type": "json",
			"default": "{\n  \"begin\": {\n    \"partitionedDml\": {},\n    \"readOnly\": {},\n    \"readWrite\": {}\n  },\n  \"singleUse\": {}\n}",
			"description": "This message is used to select the transaction in which a Read or ExecuteSql call runs. See TransactionOptions for more information about transactions.",
			"routing": {
				"send": {
					"property": "transaction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Batch Dml"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{session}:executeSql",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "session",
			"required": true,
			"description": "Required. The session in which the SQL query should be performed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "Data Boost Enabled",
			"name": "dataBoostEnabled",
			"type": "boolean",
			"default": true,
			"description": "If this is for a partitioned query and this field is set to `true`, the request will be executed via Spanner independent compute resources. If the field is set to `true` but the request does not set `partition_token`, the API will return an `INVALID_ARGUMENT` error.",
			"routing": {
				"send": {
					"property": "dataBoostEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "Param Types",
			"name": "paramTypes",
			"type": "json",
			"default": "{}",
			"description": "It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL statement parameters. See the definition of Type for more information about SQL types.",
			"routing": {
				"send": {
					"property": "paramTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "Params",
			"name": "params",
			"type": "json",
			"default": "{}",
			"description": "Parameter names and values that bind to placeholders in the SQL string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names must conform to the naming requirements of identifiers as specified at https://cloud.google.com/spanner/docs/lexical#identifiers. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `\"WHERE id > @msg_id AND id < @msg_id + 100\"` It is an error to execute a SQL statement with unbound parameters.",
			"routing": {
				"send": {
					"property": "params",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "Partition Token",
			"name": "partitionToken",
			"type": "string",
			"default": "",
			"description": "If present, results will be restricted to the specified partition previously created using PartitionQuery(). There must be an exact match for the values of fields common to this message and the PartitionQueryRequest message used to create this partition_token.",
			"routing": {
				"send": {
					"property": "partitionToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "Query Mode",
			"name": "queryMode",
			"type": "options",
			"default": "NORMAL",
			"description": "Used to control the amount of debugging information returned in ResultSetStats. If partition_token is set, query_mode can only be set to QueryMode.NORMAL.",
			"options": [
				{
					"name": "NORMAL",
					"value": "NORMAL"
				},
				{
					"name": "PLAN",
					"value": "PLAN"
				},
				{
					"name": "PROFILE",
					"value": "PROFILE"
				}
			],
			"routing": {
				"send": {
					"property": "queryMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "Query Options",
			"name": "queryOptions",
			"type": "json",
			"default": "{}",
			"description": "Query optimizer configuration.",
			"routing": {
				"send": {
					"property": "queryOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "Request Options",
			"name": "requestOptions",
			"type": "json",
			"default": "{}",
			"description": "Common request options for various APIs.",
			"routing": {
				"send": {
					"property": "requestOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "Resume Token",
			"name": "resumeToken",
			"type": "string",
			"default": "",
			"description": "If this request is resuming a previously interrupted SQL statement execution, `resume_token` should be copied from the last PartialResultSet yielded before the interruption. Doing this enables the new SQL statement execution to resume where the last one left off. The rest of the request parameters must exactly match the request that yielded this token.",
			"routing": {
				"send": {
					"property": "resumeToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "Seqno",
			"name": "seqno",
			"type": "string",
			"default": "",
			"description": "A per-transaction sequence number used to identify this request. This field makes each request idempotent such that if the request is received multiple times, at most one will succeed. The sequence number must be monotonically increasing within the transaction. If a request arrives for the first time with an out-of-order sequence number, the transaction may be aborted. Replays of previously handled requests will yield the same response as the first execution. Required for DML statements. Ignored for queries.",
			"routing": {
				"send": {
					"property": "seqno",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "SQL",
			"name": "sql",
			"type": "string",
			"default": "",
			"description": "Required. The SQL string.",
			"routing": {
				"send": {
					"property": "sql",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "Transaction",
			"name": "transaction",
			"type": "json",
			"default": "{\n  \"begin\": {\n    \"partitionedDml\": {},\n    \"readOnly\": {},\n    \"readWrite\": {}\n  },\n  \"singleUse\": {}\n}",
			"description": "This message is used to select the transaction in which a Read or ExecuteSql call runs. See TransactionOptions for more information about transactions.",
			"routing": {
				"send": {
					"property": "transaction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute SQL"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{session}:executeStreamingSql",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "session",
			"required": true,
			"description": "Required. The session in which the SQL query should be performed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "Data Boost Enabled",
			"name": "dataBoostEnabled",
			"type": "boolean",
			"default": true,
			"description": "If this is for a partitioned query and this field is set to `true`, the request will be executed via Spanner independent compute resources. If the field is set to `true` but the request does not set `partition_token`, the API will return an `INVALID_ARGUMENT` error.",
			"routing": {
				"send": {
					"property": "dataBoostEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "Param Types",
			"name": "paramTypes",
			"type": "json",
			"default": "{}",
			"description": "It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL statement parameters. See the definition of Type for more information about SQL types.",
			"routing": {
				"send": {
					"property": "paramTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "Params",
			"name": "params",
			"type": "json",
			"default": "{}",
			"description": "Parameter names and values that bind to placeholders in the SQL string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names must conform to the naming requirements of identifiers as specified at https://cloud.google.com/spanner/docs/lexical#identifiers. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `\"WHERE id > @msg_id AND id < @msg_id + 100\"` It is an error to execute a SQL statement with unbound parameters.",
			"routing": {
				"send": {
					"property": "params",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "Partition Token",
			"name": "partitionToken",
			"type": "string",
			"default": "",
			"description": "If present, results will be restricted to the specified partition previously created using PartitionQuery(). There must be an exact match for the values of fields common to this message and the PartitionQueryRequest message used to create this partition_token.",
			"routing": {
				"send": {
					"property": "partitionToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "Query Mode",
			"name": "queryMode",
			"type": "options",
			"default": "NORMAL",
			"description": "Used to control the amount of debugging information returned in ResultSetStats. If partition_token is set, query_mode can only be set to QueryMode.NORMAL.",
			"options": [
				{
					"name": "NORMAL",
					"value": "NORMAL"
				},
				{
					"name": "PLAN",
					"value": "PLAN"
				},
				{
					"name": "PROFILE",
					"value": "PROFILE"
				}
			],
			"routing": {
				"send": {
					"property": "queryMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "Query Options",
			"name": "queryOptions",
			"type": "json",
			"default": "{}",
			"description": "Query optimizer configuration.",
			"routing": {
				"send": {
					"property": "queryOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "Request Options",
			"name": "requestOptions",
			"type": "json",
			"default": "{}",
			"description": "Common request options for various APIs.",
			"routing": {
				"send": {
					"property": "requestOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "Resume Token",
			"name": "resumeToken",
			"type": "string",
			"default": "",
			"description": "If this request is resuming a previously interrupted SQL statement execution, `resume_token` should be copied from the last PartialResultSet yielded before the interruption. Doing this enables the new SQL statement execution to resume where the last one left off. The rest of the request parameters must exactly match the request that yielded this token.",
			"routing": {
				"send": {
					"property": "resumeToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "Seqno",
			"name": "seqno",
			"type": "string",
			"default": "",
			"description": "A per-transaction sequence number used to identify this request. This field makes each request idempotent such that if the request is received multiple times, at most one will succeed. The sequence number must be monotonically increasing within the transaction. If a request arrives for the first time with an out-of-order sequence number, the transaction may be aborted. Replays of previously handled requests will yield the same response as the first execution. Required for DML statements. Ignored for queries.",
			"routing": {
				"send": {
					"property": "seqno",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "SQL",
			"name": "sql",
			"type": "string",
			"default": "",
			"description": "Required. The SQL string.",
			"routing": {
				"send": {
					"property": "sql",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "Transaction",
			"name": "transaction",
			"type": "json",
			"default": "{\n  \"begin\": {\n    \"partitionedDml\": {},\n    \"readOnly\": {},\n    \"readWrite\": {}\n  },\n  \"singleUse\": {}\n}",
			"description": "This message is used to select the transaction in which a Read or ExecuteSql call runs. See TransactionOptions for more information about transactions.",
			"routing": {
				"send": {
					"property": "transaction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Execute Streaming SQL"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{session}:partitionQuery",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Query"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "session",
			"required": true,
			"description": "Required. The session used to create the partitions.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Query"
					]
				}
			}
		},
		{
			"displayName": "Param Types",
			"name": "paramTypes",
			"type": "json",
			"default": "{}",
			"description": "It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL query parameters. See the definition of Type for more information about SQL types.",
			"routing": {
				"send": {
					"property": "paramTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Query"
					]
				}
			}
		},
		{
			"displayName": "Params",
			"name": "params",
			"type": "json",
			"default": "{}",
			"description": "Parameter names and values that bind to placeholders in the SQL string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names can contain letters, numbers, and underscores. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `\"WHERE id > @msg_id AND id < @msg_id + 100\"` It is an error to execute a SQL statement with unbound parameters.",
			"routing": {
				"send": {
					"property": "params",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Query"
					]
				}
			}
		},
		{
			"displayName": "Partition Options",
			"name": "partitionOptions",
			"type": "json",
			"default": "{}",
			"description": "Options for a PartitionQueryRequest and PartitionReadRequest.",
			"routing": {
				"send": {
					"property": "partitionOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Query"
					]
				}
			}
		},
		{
			"displayName": "SQL",
			"name": "sql",
			"type": "string",
			"default": "",
			"description": "Required. The query request to generate partitions for. The request will fail if the query is not root partitionable. The query plan of a root partitionable query has a single distributed union operator. A distributed union operator conceptually divides one or more tables into multiple splits, remotely evaluates a subquery independently on each split, and then unions all results. This must not contain DML commands, such as INSERT, UPDATE, or DELETE. Use ExecuteStreamingSql with a PartitionedDml transaction for large, partition-friendly DML operations.",
			"routing": {
				"send": {
					"property": "sql",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Query"
					]
				}
			}
		},
		{
			"displayName": "Transaction",
			"name": "transaction",
			"type": "json",
			"default": "{\n  \"begin\": {\n    \"partitionedDml\": {},\n    \"readOnly\": {},\n    \"readWrite\": {}\n  },\n  \"singleUse\": {}\n}",
			"description": "This message is used to select the transaction in which a Read or ExecuteSql call runs. See TransactionOptions for more information about transactions.",
			"routing": {
				"send": {
					"property": "transaction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Query"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{session}:partitionRead",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Read"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "session",
			"required": true,
			"description": "Required. The session used to create the partitions.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Read"
					]
				}
			}
		},
		{
			"displayName": "Columns",
			"name": "columns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The columns of table to be returned for each row matching this request.",
			"routing": {
				"send": {
					"property": "columns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Read"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"type": "string",
			"default": "",
			"description": "If non-empty, the name of an index on table. This index is used instead of the table primary key when interpreting key_set and sorting result rows. See key_set for further information.",
			"routing": {
				"send": {
					"property": "index",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Read"
					]
				}
			}
		},
		{
			"displayName": "Key Set",
			"name": "keySet",
			"type": "json",
			"default": "{\n  \"keys\": [\n    [\n      null\n    ]\n  ],\n  \"ranges\": [\n    {\n      \"endClosed\": [\n        null\n      ],\n      \"endOpen\": [\n        null\n      ],\n      \"startClosed\": [\n        null\n      ],\n      \"startOpen\": [\n        null\n      ]\n    }\n  ]\n}",
			"description": "`KeySet` defines a collection of Cloud Spanner keys and/or key ranges. All the keys are expected to be in the same table or index. The keys need not be sorted in any particular way. If the same key is specified multiple times in the set (for example if two ranges, two keys, or a key and a range overlap), Cloud Spanner behaves as if the key were only specified once.",
			"routing": {
				"send": {
					"property": "keySet",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Read"
					]
				}
			}
		},
		{
			"displayName": "Partition Options",
			"name": "partitionOptions",
			"type": "json",
			"default": "{}",
			"description": "Options for a PartitionQueryRequest and PartitionReadRequest.",
			"routing": {
				"send": {
					"property": "partitionOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Read"
					]
				}
			}
		},
		{
			"displayName": "Table",
			"name": "table",
			"type": "string",
			"default": "",
			"description": "Required. The name of the table in the database to be read.",
			"routing": {
				"send": {
					"property": "table",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Read"
					]
				}
			}
		},
		{
			"displayName": "Transaction",
			"name": "transaction",
			"type": "json",
			"default": "{\n  \"begin\": {\n    \"partitionedDml\": {},\n    \"readOnly\": {},\n    \"readWrite\": {}\n  },\n  \"singleUse\": {}\n}",
			"description": "This message is used to select the transaction in which a Read or ExecuteSql call runs. See TransactionOptions for more information about transactions.",
			"routing": {
				"send": {
					"property": "transaction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Partition Read"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{session}:read",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "session",
			"required": true,
			"description": "Required. The session in which the read should be performed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "Columns",
			"name": "columns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Required. The columns of table to be returned for each row matching this request.",
			"routing": {
				"send": {
					"property": "columns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "Data Boost Enabled",
			"name": "dataBoostEnabled",
			"type": "boolean",
			"default": true,
			"description": "If this is for a partitioned read and this field is set to `true`, the request will be executed via Spanner independent compute resources. If the field is set to `true` but the request does not set `partition_token`, the API will return an `INVALID_ARGUMENT` error.",
			"routing": {
				"send": {
					"property": "dataBoostEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"type": "string",
			"default": "",
			"description": "If non-empty, the name of an index on table. This index is used instead of the table primary key when interpreting key_set and sorting result rows. See key_set for further information.",
			"routing": {
				"send": {
					"property": "index",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "Key Set",
			"name": "keySet",
			"type": "json",
			"default": "{\n  \"keys\": [\n    [\n      null\n    ]\n  ],\n  \"ranges\": [\n    {\n      \"endClosed\": [\n        null\n      ],\n      \"endOpen\": [\n        null\n      ],\n      \"startClosed\": [\n        null\n      ],\n      \"startOpen\": [\n        null\n      ]\n    }\n  ]\n}",
			"description": "`KeySet` defines a collection of Cloud Spanner keys and/or key ranges. All the keys are expected to be in the same table or index. The keys need not be sorted in any particular way. If the same key is specified multiple times in the set (for example if two ranges, two keys, or a key and a range overlap), Cloud Spanner behaves as if the key were only specified once.",
			"routing": {
				"send": {
					"property": "keySet",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"type": "string",
			"default": "",
			"description": "If greater than zero, only the first `limit` rows are yielded. If `limit` is zero, the default is no limit. A limit cannot be specified if `partition_token` is set.",
			"routing": {
				"send": {
					"property": "limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "Partition Token",
			"name": "partitionToken",
			"type": "string",
			"default": "",
			"description": "If present, results will be restricted to the specified partition previously created using PartitionRead(). There must be an exact match for the values of fields common to this message and the PartitionReadRequest message used to create this partition_token.",
			"routing": {
				"send": {
					"property": "partitionToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "Request Options",
			"name": "requestOptions",
			"type": "json",
			"default": "{}",
			"description": "Common request options for various APIs.",
			"routing": {
				"send": {
					"property": "requestOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "Resume Token",
			"name": "resumeToken",
			"type": "string",
			"default": "",
			"description": "If this request is resuming a previously interrupted read, `resume_token` should be copied from the last PartialResultSet yielded before the interruption. Doing this enables the new read to resume where the last read left off. The rest of the request parameters must exactly match the request that yielded this token.",
			"routing": {
				"send": {
					"property": "resumeToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "Table",
			"name": "table",
			"type": "string",
			"default": "",
			"description": "Required. The name of the table in the database to be read.",
			"routing": {
				"send": {
					"property": "table",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "Transaction",
			"name": "transaction",
			"type": "json",
			"default": "{\n  \"begin\": {\n    \"partitionedDml\": {},\n    \"readOnly\": {},\n    \"readWrite\": {}\n  },\n  \"singleUse\": {}\n}",
			"description": "This message is used to select the transaction in which a Read or ExecuteSql call runs. See TransactionOptions for more information about transactions.",
			"routing": {
				"send": {
					"property": "transaction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Read"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{session}:rollback",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Rollback"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "session",
			"required": true,
			"description": "Required. The session in which the transaction to roll back is running.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Rollback"
					]
				}
			}
		},
		{
			"displayName": "Transaction ID",
			"name": "transactionId",
			"type": "string",
			"default": "",
			"description": "Required. The transaction to roll back.",
			"routing": {
				"send": {
					"property": "transactionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Rollback"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{session}:streamingRead",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
		{
			"displayName": "Session",
			"name": "session",
			"required": true,
			"description": "Required. The session in which the read should be performed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
		{
			"displayName": "Columns",
			"name": "columns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Required. The columns of table to be returned for each row matching this request.",
			"routing": {
				"send": {
					"property": "columns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
		{
			"displayName": "Data Boost Enabled",
			"name": "dataBoostEnabled",
			"type": "boolean",
			"default": true,
			"description": "If this is for a partitioned read and this field is set to `true`, the request will be executed via Spanner independent compute resources. If the field is set to `true` but the request does not set `partition_token`, the API will return an `INVALID_ARGUMENT` error.",
			"routing": {
				"send": {
					"property": "dataBoostEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"type": "string",
			"default": "",
			"description": "If non-empty, the name of an index on table. This index is used instead of the table primary key when interpreting key_set and sorting result rows. See key_set for further information.",
			"routing": {
				"send": {
					"property": "index",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
		{
			"displayName": "Key Set",
			"name": "keySet",
			"type": "json",
			"default": "{\n  \"keys\": [\n    [\n      null\n    ]\n  ],\n  \"ranges\": [\n    {\n      \"endClosed\": [\n        null\n      ],\n      \"endOpen\": [\n        null\n      ],\n      \"startClosed\": [\n        null\n      ],\n      \"startOpen\": [\n        null\n      ]\n    }\n  ]\n}",
			"description": "`KeySet` defines a collection of Cloud Spanner keys and/or key ranges. All the keys are expected to be in the same table or index. The keys need not be sorted in any particular way. If the same key is specified multiple times in the set (for example if two ranges, two keys, or a key and a range overlap), Cloud Spanner behaves as if the key were only specified once.",
			"routing": {
				"send": {
					"property": "keySet",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"type": "string",
			"default": "",
			"description": "If greater than zero, only the first `limit` rows are yielded. If `limit` is zero, the default is no limit. A limit cannot be specified if `partition_token` is set.",
			"routing": {
				"send": {
					"property": "limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
		{
			"displayName": "Partition Token",
			"name": "partitionToken",
			"type": "string",
			"default": "",
			"description": "If present, results will be restricted to the specified partition previously created using PartitionRead(). There must be an exact match for the values of fields common to this message and the PartitionReadRequest message used to create this partition_token.",
			"routing": {
				"send": {
					"property": "partitionToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
		{
			"displayName": "Request Options",
			"name": "requestOptions",
			"type": "json",
			"default": "{}",
			"description": "Common request options for various APIs.",
			"routing": {
				"send": {
					"property": "requestOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
		{
			"displayName": "Resume Token",
			"name": "resumeToken",
			"type": "string",
			"default": "",
			"description": "If this request is resuming a previously interrupted read, `resume_token` should be copied from the last PartialResultSet yielded before the interruption. Doing this enables the new read to resume where the last read left off. The rest of the request parameters must exactly match the request that yielded this token.",
			"routing": {
				"send": {
					"property": "resumeToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
		{
			"displayName": "Table",
			"name": "table",
			"type": "string",
			"default": "",
			"description": "Required. The name of the table in the database to be read.",
			"routing": {
				"send": {
					"property": "table",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
		{
			"displayName": "Transaction",
			"name": "transaction",
			"type": "json",
			"default": "{\n  \"begin\": {\n    \"partitionedDml\": {},\n    \"readOnly\": {},\n    \"readWrite\": {}\n  },\n  \"singleUse\": {}\n}",
			"description": "This message is used to select the transaction in which a Read or ExecuteSql call runs. See TransactionOptions for more information about transactions.",
			"routing": {
				"send": {
					"property": "transaction",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Spanner Projects Instances Databases Sessions Streaming Read"
					]
				}
			}
		},
];
