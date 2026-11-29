export interface OpenApiDocument {
  openapi: "3.1.0";
  info: { title: string; version: string; description: string };
  servers: Array<{ url: string; description: string }>;
  components: {
    securitySchemes: Record<string, Record<string, unknown>>;
    parameters: Record<string, Record<string, unknown>>;
    schemas: Record<string, Record<string, unknown>>;
  };
  paths: Record<string, Record<string, unknown>>;
}

const SPEC: OpenApiDocument = {
  "openapi": "3.1.0",
  "info": {
    "title": "Visitoring API",
    "version": "0.1.0",
    "description": "Lightweight website analytics collection and operational health API."
  },
  "servers": [
    {
      "url": "/",
      "description": "Current visitoring host"
    }
  ],
  "components": {
    "securitySchemes": {
      "BearerAuth": {
        "type": "http",
        "scheme": "bearer",
        "bearerFormat": "JWT",
        "description": "Perminister session JWT or service API key."
      }
    },
    "parameters": {
      "XTraceId": {
        "name": "X-Trace-Id",
        "in": "header",
        "required": false,
        "description": "Optional cross-block correlation trace identifier.",
        "schema": {
          "type": "string",
          "maxLength": 128
        }
      }
    },
    "schemas": {
      "ErrorResponse": {
        "type": "object",
        "required": [
          "error"
        ],
        "properties": {
          "error": {
            "type": "string"
          }
        }
      },
      "GenericJsonObject": {
        "type": "object",
        "additionalProperties": true
      }
    }
  },
  "paths": {
    "/api/collect": {
      "post": {
        "operationId": "postCollect",
        "summary": "POST /api/collect",
        "tags": [
          "Collect"
        ],
        "parameters": [
          {
            "$ref": "#/components/parameters/XTraceId"
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GenericJsonObject"
                }
              }
            }
          },
          "400": {
            "description": "Error response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        },
        "requestBody": {
          "required": false,
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/GenericJsonObject"
              }
            }
          }
        },
        "security": [
          {
            "BearerAuth": []
          }
        ]
      }
    },
    "/api/cron/retention": {
      "get": {
        "operationId": "getCronRetention",
        "summary": "GET /api/cron/retention",
        "tags": [
          "Cron"
        ],
        "parameters": [
          {
            "$ref": "#/components/parameters/XTraceId"
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GenericJsonObject"
                }
              }
            }
          },
          "400": {
            "description": "Error response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        },
        "security": [
          {
            "BearerAuth": []
          }
        ]
      }
    },
    "/api/health/live": {
      "get": {
        "operationId": "getHealthLive",
        "summary": "GET /api/health/live",
        "tags": [
          "System"
        ],
        "parameters": [
          {
            "$ref": "#/components/parameters/XTraceId"
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GenericJsonObject"
                }
              }
            }
          },
          "400": {
            "description": "Error response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/health/ready": {
      "get": {
        "operationId": "getHealthReady",
        "summary": "GET /api/health/ready",
        "tags": [
          "System"
        ],
        "parameters": [
          {
            "$ref": "#/components/parameters/XTraceId"
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GenericJsonObject"
                }
              }
            }
          },
          "400": {
            "description": "Error response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/openapi.json": {
      "get": {
        "operationId": "getOpenapijson",
        "summary": "GET /api/openapi.json",
        "tags": [
          "System"
        ],
        "parameters": [
          {
            "$ref": "#/components/parameters/XTraceId"
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GenericJsonObject"
                }
              }
            }
          },
          "400": {
            "description": "Error response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/perminister/role-catalog": {
      "get": {
        "operationId": "getPerministerRolecatalog",
        "summary": "GET /api/perminister/role-catalog",
        "tags": [
          "Perminister"
        ],
        "parameters": [
          {
            "$ref": "#/components/parameters/XTraceId"
          }
        ],
        "responses": {
          "200": {
            "description": "Success",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/GenericJsonObject"
                }
              }
            }
          },
          "400": {
            "description": "Error response",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        },
        "security": [
          {
            "BearerAuth": []
          }
        ]
      }
    }
  }
};

export function buildOpenApiSpec(): OpenApiDocument {
  return SPEC;
}
