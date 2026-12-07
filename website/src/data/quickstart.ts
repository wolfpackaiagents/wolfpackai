/**
 * Commands and addresses for the one-command quickstarts.
 *
 * These are code, not prose: they are never translated and every page that
 * shows them imports them from here, so the landing page, the installation
 * guide and the Studio quickstart cannot drift apart.
 */

export const AMP_COMMAND =
  "curl -fsSL https://wolfpackai.io/docker/amp/docker-compose.yaml | docker compose -p wolfpack-amp -f - up -d";

export const STUDIO_COMMAND =
  "curl -fsSL https://wolfpackai.io/docker/studio/docker-compose.yaml | STUDIO_NETWORK_NAME=wolfpack-studio-instances docker compose -p wolfpack-studio -f - up -d";

export const AMP_UI_URL = "http://localhost:8080";
export const AMP_API_URL = "http://localhost:8000";
export const STUDIO_UI_URL = "http://localhost:8090";
export const STUDIO_AMP_URL = "http://host.docker.internal:8000";

export const AMP_ADMIN_KEY_COMMAND = "docker exec wolfpack-amp-backend-1 cat /secrets/admin_api_key";

export const AMP_STOP_COMMANDS = `# Stop
docker compose -p wolfpack-amp down

# Stop and erase all data
docker compose -p wolfpack-amp down -v`;

export const STUDIO_STOP_COMMANDS = `# Stop
STUDIO_NETWORK_NAME=wolfpack-studio-instances docker compose -p wolfpack-studio down

# Stop and erase all data
STUDIO_NETWORK_NAME=wolfpack-studio-instances docker compose -p wolfpack-studio down -v`;

export const STUDIO_INSTANCES_STOP_COMMAND =
  "docker rm -f $(docker ps -aq --filter label=wolfpack.studio.managed=true)";

export const STUDIO_PIN_VERSION_COMMAND =
  "curl -fsSL https://wolfpackai.io/docker/studio/docker-compose.yaml | STUDIO_NETWORK_NAME=wolfpack-studio-instances WOLFPACK_STUDIO_VERSION=<version> docker compose -p wolfpack-studio -f - up -d";

export const STUDIO_PORT_COMMAND =
  "curl -fsSL https://wolfpackai.io/docker/studio/docker-compose.yaml | STUDIO_NETWORK_NAME=wolfpack-studio-instances STUDIO_PORT=8091 docker compose -p wolfpack-studio -f - up -d";

export const AMP_SDK_ONBOARDING = `KEY=$(docker exec wolfpack-amp-backend-1 cat /secrets/admin_api_key)

# 1. Organization
curl -s -X POST localhost:8000/admin/organizations -H "X-Admin-Key: $KEY" -H "Content-Type: application/json" -d '{"name":"My company"}'

# 2. Project (use the "id" returned above)
curl -s -X POST localhost:8000/admin/projects -H "X-Admin-Key: $KEY" -H "Content-Type: application/json" -d '{"organization_id":"<org id>","name":"My project"}'

# 3. Editor API key (use the project "id"); the response carries "secret_key"
curl -s -X POST localhost:8000/admin/api-keys -H "X-Admin-Key: $KEY" -H "Content-Type: application/json" -d '{"project_id":"<project id>","role":"editor","note":"sdk"}'`;

export const AMP_SDK_ENV = `export WOLFPACK_AMP_URL=http://localhost:8000
export WOLFPACK_AMP_API_KEY="pk-wp-...:..."   # the secret_key from step 3`;

export const AMP_OPTIONAL_ENV = ["AMP_UI_PORT", "AMP_API_PORT", "WOLFPACK_AMP_BACKEND_VERSION", "WOLFPACK_AMP_FRONTEND_VERSION"] as const;
export const STUDIO_OPTIONAL_ENV = ["STUDIO_PORT", "STUDIO_BIND_ADDRESS", "WOLFPACK_STUDIO_VERSION"] as const;
