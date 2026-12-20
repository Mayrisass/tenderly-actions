import {
	ActionFn,
	Context,
	Event,
	Network
} from '@tenderly/actions'

/**
 * Tenderly Virtual Environment wiring.
 *
 *   VNet    : Husband Media
 *   Org     : Mayrisa
 *   Network : katana
 */
const VNET_KATANA_RPC_URL =
	'https://virtual.katana.eu.rpc.tenderly.co/mayrisa/project/187e21-b5376c'

const STORAGE_BLOCK = 'vnet.katana.blockNumber'
const STORAGE_CHAIN = 'vnet.katana.chainId'

type RpcResponse = {
	result?: unknown
	error?: { code: number; message: string }
}

async function rpc(url: string, method: string, params: unknown[] = []): Promise<unknown> {
	const response = await fetch(url, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params })
	})

	if (!response.ok) {
		throw new Error(`RPC HTTP ${response.status} while calling ${method}`)
	}

	const body = (await response.json()) as RpcResponse

	if (body.error) {
		throw new Error(`RPC error while calling ${method}: ${body.error.message}`)
	}

	return body.result
}

/**
 * Resolves the VNet RPC URL, in order of preference:
 *
 *  1. secret TENDERLY_VNET_KATANA_RPC_URL — lets you rotate the VNet without redeploying
 *  2. Tenderly gateway for the katana network
 *  3. the VNet URL hard-coded above
 */
async function resolveVnetRpcUrl(context: Context): Promise<string> {
	try {
		const fromSecrets = await context.secrets.get('TENDERLY_VNET_KATANA_RPC_URL')
		if (fromSecrets) {
			return fromSecrets
		}
	} catch {
		// Secret not configured - fall through to the gateway.
	}

	try {
		const gateway = context.gateways.getGateway(Network.KATANA)
		if (gateway) {
			return gateway
		}
	} catch {
		// Gateway unavailable in this execution context.
	}

	return VNET_KATANA_RPC_URL
}

/**
 * Reads chain ID and latest block number from the Katana VNet and persists them
 * in project storage, so other actions can read them without hitting the RPC.
 */
export const recordVnetBlockFn: ActionFn = async (context: Context, event: Event) => {
	const url = await resolveVnetRpcUrl(context)

	const [blockNumberHex, chainIdHex] = await Promise.all([
		rpc(url, 'eth_blockNumber'),
		rpc(url, 'eth_chainId')
	])

	const blockNumber = parseInt(blockNumberHex as string, 16)
	const chainId = parseInt(chainIdHex as string, 16)

	await context.storage.putNumber(STORAGE_BLOCK, blockNumber)
	await context.storage.putNumber(STORAGE_CHAIN, chainId)

	console.log(`VNet katana (chain ${chainId}) latest block: ${blockNumber}`)

	return { url, chainId, blockNumber }
}
