import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Fetch Deactivation",
					"value": "Fetch Deactivation",
					"action": "Fetch Deactivation",
					"description": "Fetch a list of all United States numbers that have been deactivated on a specific date.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Deactivations"
						}
					}
				},
				{
					"name": "Delete Domain Cert V 4",
					"value": "Delete Domain Cert V 4",
					"action": "Delete Domain Cert V 4",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/LinkShortening/Domains/{{$parameter[\"DomainSid\"]}}/Certificate"
						}
					}
				},
				{
					"name": "Fetch Domain Cert V 4",
					"value": "Fetch Domain Cert V 4",
					"action": "Fetch Domain Cert V 4",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/LinkShortening/Domains/{{$parameter[\"DomainSid\"]}}/Certificate"
						}
					}
				},
				{
					"name": "Update Domain Cert V 4",
					"value": "Update Domain Cert V 4",
					"action": "Update Domain Cert V 4",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/LinkShortening/Domains/{{$parameter[\"DomainSid\"]}}/Certificate"
						}
					}
				},
				{
					"name": "Fetch Domain Config",
					"value": "Fetch Domain Config",
					"action": "Fetch Domain Config",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/LinkShortening/Domains/{{$parameter[\"DomainSid\"]}}/Config"
						}
					}
				},
				{
					"name": "Update Domain Config",
					"value": "Update Domain Config",
					"action": "Update Domain Config",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/LinkShortening/Domains/{{$parameter[\"DomainSid\"]}}/Config"
						}
					}
				},
				{
					"name": "Delete Linkshortening Messaging Service",
					"value": "Delete Linkshortening Messaging Service",
					"action": "Delete Linkshortening Messaging Service",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/LinkShortening/Domains/{{$parameter[\"DomainSid\"]}}/MessagingServices/{{$parameter[\"MessagingServiceSid\"]}}"
						}
					}
				},
				{
					"name": "Create Linkshortening Messaging Service",
					"value": "Create Linkshortening Messaging Service",
					"action": "Create Linkshortening Messaging Service",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/LinkShortening/Domains/{{$parameter[\"DomainSid\"]}}/MessagingServices/{{$parameter[\"MessagingServiceSid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Domain Config Messaging Service",
					"value": "Fetch Domain Config Messaging Service",
					"action": "Fetch Domain Config Messaging Service",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/LinkShortening/MessagingService/{{$parameter[\"MessagingServiceSid\"]}}/DomainConfig"
						}
					}
				},
				{
					"name": "List Service",
					"value": "List Service",
					"action": "List Service",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services"
						}
					}
				},
				{
					"name": "Create Service",
					"value": "Create Service",
					"action": "Create Service",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services"
						}
					}
				},
				{
					"name": "Create External Campaign",
					"value": "Create External Campaign",
					"action": "Create External Campaign",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/PreregisteredUsa2p"
						}
					}
				},
				{
					"name": "Fetch Usecase",
					"value": "Fetch Usecase",
					"action": "Fetch Usecase",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/Usecases"
						}
					}
				},
				{
					"name": "List Us App To Person",
					"value": "List Us App To Person",
					"action": "List Us App To Person",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"MessagingServiceSid\"]}}/Compliance/Usa2p"
						}
					}
				},
				{
					"name": "Create Us App To Person",
					"value": "Create Us App To Person",
					"action": "Create Us App To Person",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"MessagingServiceSid\"]}}/Compliance/Usa2p"
						}
					}
				},
				{
					"name": "Fetch Us App To Person Usecase",
					"value": "Fetch Us App To Person Usecase",
					"action": "Fetch Us App To Person Usecase",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"MessagingServiceSid\"]}}/Compliance/Usa2p/Usecases"
						}
					}
				},
				{
					"name": "Delete Us App To Person",
					"value": "Delete Us App To Person",
					"action": "Delete Us App To Person",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"MessagingServiceSid\"]}}/Compliance/Usa2p/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Us App To Person",
					"value": "Fetch Us App To Person",
					"action": "Fetch Us App To Person",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"MessagingServiceSid\"]}}/Compliance/Usa2p/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Alpha Sender",
					"value": "List Alpha Sender",
					"action": "List Alpha Sender",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/AlphaSenders"
						}
					}
				},
				{
					"name": "Create Alpha Sender",
					"value": "Create Alpha Sender",
					"action": "Create Alpha Sender",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/AlphaSenders"
						}
					}
				},
				{
					"name": "Delete Alpha Sender",
					"value": "Delete Alpha Sender",
					"action": "Delete Alpha Sender",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/AlphaSenders/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Alpha Sender",
					"value": "Fetch Alpha Sender",
					"action": "Fetch Alpha Sender",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/AlphaSenders/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Phone Number",
					"value": "List Phone Number",
					"action": "List Phone Number",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/PhoneNumbers"
						}
					}
				},
				{
					"name": "Create Phone Number",
					"value": "Create Phone Number",
					"action": "Create Phone Number",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/PhoneNumbers"
						}
					}
				},
				{
					"name": "Delete Phone Number",
					"value": "Delete Phone Number",
					"action": "Delete Phone Number",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/PhoneNumbers/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Phone Number",
					"value": "Fetch Phone Number",
					"action": "Fetch Phone Number",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/PhoneNumbers/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Short Code",
					"value": "List Short Code",
					"action": "List Short Code",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/ShortCodes"
						}
					}
				},
				{
					"name": "Create Short Code",
					"value": "Create Short Code",
					"action": "Create Short Code",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/ShortCodes"
						}
					}
				},
				{
					"name": "Delete Short Code",
					"value": "Delete Short Code",
					"action": "Delete Short Code",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/ShortCodes/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Short Code",
					"value": "Fetch Short Code",
					"action": "Fetch Short Code",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"ServiceSid\"]}}/ShortCodes/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Delete Service",
					"value": "Delete Service",
					"action": "Delete Service",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/Services/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Service",
					"value": "Fetch Service",
					"action": "Fetch Service",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Services/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Service",
					"value": "Update Service",
					"action": "Update Service",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Services/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Tollfree Verification",
					"value": "List Tollfree Verification",
					"action": "List Tollfree Verification",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Tollfree/Verifications"
						}
					}
				},
				{
					"name": "Create Tollfree Verification",
					"value": "Create Tollfree Verification",
					"action": "Create Tollfree Verification",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Tollfree/Verifications"
						}
					}
				},
				{
					"name": "Fetch Tollfree Verification",
					"value": "Fetch Tollfree Verification",
					"action": "Fetch Tollfree Verification",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/Tollfree/Verifications/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Tollfree Verification",
					"value": "Update Tollfree Verification",
					"action": "Update Tollfree Verification",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/Tollfree/Verifications/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Brand Registrations",
					"value": "List Brand Registrations",
					"action": "List Brand Registrations",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/a2p/BrandRegistrations"
						}
					}
				},
				{
					"name": "Create Brand Registrations",
					"value": "Create Brand Registrations",
					"action": "Create Brand Registrations",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/a2p/BrandRegistrations"
						}
					}
				},
				{
					"name": "Create Brand Registration Otp",
					"value": "Create Brand Registration Otp",
					"action": "Create Brand Registration Otp",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/a2p/BrandRegistrations/{{$parameter[\"BrandRegistrationSid\"]}}/SmsOtp"
						}
					}
				},
				{
					"name": "List Brand Vetting",
					"value": "List Brand Vetting",
					"action": "List Brand Vetting",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/a2p/BrandRegistrations/{{$parameter[\"BrandSid\"]}}/Vettings"
						}
					}
				},
				{
					"name": "Create Brand Vetting",
					"value": "Create Brand Vetting",
					"action": "Create Brand Vetting",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/a2p/BrandRegistrations/{{$parameter[\"BrandSid\"]}}/Vettings"
						}
					}
				},
				{
					"name": "Fetch Brand Vetting",
					"value": "Fetch Brand Vetting",
					"action": "Fetch Brand Vetting",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/a2p/BrandRegistrations/{{$parameter[\"BrandSid\"]}}/Vettings/{{$parameter[\"BrandVettingSid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Brand Registrations",
					"value": "Fetch Brand Registrations",
					"action": "Fetch Brand Registrations",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/a2p/BrandRegistrations/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Brand Registrations",
					"value": "Update Brand Registrations",
					"action": "Update Brand Registrations",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/a2p/BrandRegistrations/{{$parameter[\"Sid\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/Deactivations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Deactivation"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "Date",
			"description": "The request will return a list of all United States Phone Numbers that were deactivated on the day specified by this parameter. This date should be specified in YYYY-MM-DD format.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Deactivation"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Deactivation"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/LinkShortening/Domains/{DomainSid}/Certificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Cert V 4"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "Unique string used to identify the domain that this certificate should be associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Cert V 4"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Cert V 4"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/LinkShortening/Domains/{DomainSid}/Certificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Domain Cert V 4"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "Unique string used to identify the domain that this certificate should be associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Domain Cert V 4"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Domain Cert V 4"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/LinkShortening/Domains/{DomainSid}/Certificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Cert V 4"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "Unique string used to identify the domain that this certificate should be associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Cert V 4"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/LinkShortening/Domains/{DomainSid}/Certificate<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Cert V 4"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Cert V 4"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/LinkShortening/Domains/{DomainSid}/Config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "Unique string used to identify the domain that this config should be associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Domain Config"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/LinkShortening/Domains/{DomainSid}/Config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "Unique string used to identify the domain that this config should be associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Config"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/LinkShortening/Domains/{DomainSid}/Config<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Config"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Config"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/LinkShortening/Domains/{DomainSid}/MessagingServices/{MessagingServiceSid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Linkshortening Messaging Service"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The domain SID to dissociate from a messaging service. With URL shortening enabled, links in messages sent with the associated messaging service will be shortened to the provided domain",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Linkshortening Messaging Service"
					]
				}
			}
		},
		{
			"displayName": "Messaging Service Sid",
			"name": "MessagingServiceSid",
			"required": true,
			"description": "A messaging service SID to dissociate from a domain. With URL shortening enabled, links in messages sent with the provided messaging service will be shortened to the associated domain",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Linkshortening Messaging Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Linkshortening Messaging Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/LinkShortening/Domains/{DomainSid}/MessagingServices/{MessagingServiceSid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Linkshortening Messaging Service"
					]
				}
			}
		},
		{
			"displayName": "Domain Sid",
			"name": "DomainSid",
			"required": true,
			"description": "The domain SID to associate with a messaging service. With URL shortening enabled, links in messages sent with the associated messaging service will be shortened to the provided domain",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Linkshortening Messaging Service"
					]
				}
			}
		},
		{
			"displayName": "Messaging Service Sid",
			"name": "MessagingServiceSid",
			"required": true,
			"description": "A messaging service SID to associate with a domain. With URL shortening enabled, links in messages sent with the provided messaging service will be shortened to the associated domain",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Linkshortening Messaging Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Linkshortening Messaging Service"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/LinkShortening/MessagingService/{MessagingServiceSid}/DomainConfig",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Domain Config Messaging Service"
					]
				}
			}
		},
		{
			"displayName": "Messaging Service Sid",
			"name": "MessagingServiceSid",
			"required": true,
			"description": "Unique string used to identify the Messaging service that this domain should be associated with.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Domain Config Messaging Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Domain Config Messaging Service"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/PreregisteredUsa2p",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create External Campaign"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/PreregisteredUsa2p<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create External Campaign"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create External Campaign"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/Usecases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Usecase"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Usecase"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{MessagingServiceSid}/Compliance/Usa2p",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Messaging Service Sid",
			"name": "MessagingServiceSid",
			"required": true,
			"description": "The SID of the [Messaging Service](https://www.twilio.com/docs/messaging/services/api) to fetch the resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{MessagingServiceSid}/Compliance/Usa2p",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Messaging Service Sid",
			"name": "MessagingServiceSid",
			"required": true,
			"description": "The SID of the [Messaging Service](https://www.twilio.com/docs/messaging/services/api) to create the resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{MessagingServiceSid}/Compliance/Usa2p<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{MessagingServiceSid}/Compliance/Usa2p/Usecases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Us App To Person Usecase"
					]
				}
			}
		},
		{
			"displayName": "Messaging Service Sid",
			"name": "MessagingServiceSid",
			"required": true,
			"description": "The SID of the [Messaging Service](https://www.twilio.com/docs/messaging/services/api) to fetch the resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Us App To Person Usecase"
					]
				}
			}
		},
		{
			"displayName": "Brand Registration Sid",
			"name": "BrandRegistrationSid",
			"description": "The unique string to identify the A2P brand.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "BrandRegistrationSid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Us App To Person Usecase"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Us App To Person Usecase"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{MessagingServiceSid}/Compliance/Usa2p/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Messaging Service Sid",
			"name": "MessagingServiceSid",
			"required": true,
			"description": "The SID of the [Messaging Service](https://www.twilio.com/docs/messaging/services/api) to delete the resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the US A2P Compliance resource to delete `QE2c6890da8086d771620e9b13fadeba0b`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{MessagingServiceSid}/Compliance/Usa2p/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Messaging Service Sid",
			"name": "MessagingServiceSid",
			"required": true,
			"description": "The SID of the [Messaging Service](https://www.twilio.com/docs/messaging/services/api) to fetch the resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the US A2P Compliance resource to fetch `QE2c6890da8086d771620e9b13fadeba0b`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Us App To Person"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/AlphaSenders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/AlphaSenders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to create the resource under.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/AlphaSenders<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/AlphaSenders/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to delete the resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the AlphaSender resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/AlphaSenders/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the AlphaSender resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Alpha Sender"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/PhoneNumbers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Number"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/PhoneNumbers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to create the resource under.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Phone Number"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/PhoneNumbers<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Phone Number"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/PhoneNumbers/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to delete the resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the PhoneNumber resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Phone Number"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/PhoneNumbers/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the PhoneNumber resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Phone Number"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/ShortCodes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to read the resources from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Short Code"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/ShortCodes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Short Code"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to create the resource under.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Short Code"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{ServiceSid}/ShortCodes<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Short Code"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Short Code"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{ServiceSid}/ShortCodes/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Short Code"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to delete the resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Short Code"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the ShortCode resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Short Code"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Short Code"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{ServiceSid}/ShortCodes/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Short Code"
					]
				}
			}
		},
		{
			"displayName": "Service Sid",
			"name": "ServiceSid",
			"required": true,
			"description": "The SID of the [Service](https://www.twilio.com/docs/chat/rest/service-resource) to fetch the resource from.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Short Code"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the ShortCode resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Short Code"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Short Code"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/Services/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Service resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Services/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Service"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Service resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Service resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Services/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Tollfree/Verifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "Tollfree Phone Number Sid",
			"name": "TollfreePhoneNumberSid",
			"description": "The SID of the Phone Number associated with the Tollfree Verification.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TollfreePhoneNumberSid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "The compliance status of the Tollfree Verification record.",
			"default": "PENDING_REVIEW",
			"type": "options",
			"options": [
				{
					"name": "PENDING REVIEW",
					"value": "PENDING_REVIEW"
				},
				{
					"name": "IN REVIEW",
					"value": "IN_REVIEW"
				},
				{
					"name": "TWILIO APPROVED",
					"value": "TWILIO_APPROVED"
				},
				{
					"name": "TWILIO REJECTED",
					"value": "TWILIO_REJECTED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Tollfree/Verifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Tollfree/Verifications<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/Tollfree/Verifications/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string to identify Tollfree Verification.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Tollfree/Verifications/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string to identify Tollfree Verification.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/Tollfree/Verifications/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Tollfree Verification"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/a2p/BrandRegistrations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/a2p/BrandRegistrations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/a2p/BrandRegistrations<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/a2p/BrandRegistrations/{BrandRegistrationSid}/SmsOtp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Brand Registration Otp"
					]
				}
			}
		},
		{
			"displayName": "Brand Registration Sid",
			"name": "BrandRegistrationSid",
			"required": true,
			"description": "Brand Registration Sid of Sole Proprietor Brand.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Brand Registration Otp"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Brand Registration Otp"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/a2p/BrandRegistrations/{BrandSid}/Vettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "Brand Sid",
			"name": "BrandSid",
			"required": true,
			"description": "The SID of the Brand Registration resource of the vettings to read .",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "Vetting Provider",
			"name": "VettingProvider",
			"description": "The third-party provider of the vettings to read",
			"default": "campaign-verify",
			"type": "options",
			"options": [
				{
					"name": "Campaign Verify",
					"value": "campaign-verify"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "VettingProvider",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/a2p/BrandRegistrations/{BrandSid}/Vettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "Brand Sid",
			"name": "BrandSid",
			"required": true,
			"description": "The SID of the Brand Registration resource of the vettings to create .",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/a2p/BrandRegistrations/{BrandSid}/Vettings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/a2p/BrandRegistrations/{BrandSid}/Vettings/{BrandVettingSid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "Brand Sid",
			"name": "BrandSid",
			"required": true,
			"description": "The SID of the Brand Registration resource of the vettings to read .",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "Brand Vetting Sid",
			"name": "BrandVettingSid",
			"required": true,
			"description": "The Twilio SID of the third-party vetting record.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Brand Vetting"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/a2p/BrandRegistrations/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Brand Registration resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/a2p/BrandRegistrations/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the Brand Registration resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Brand Registrations"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Brand Registrations"
					]
				}
			}
		},
];
