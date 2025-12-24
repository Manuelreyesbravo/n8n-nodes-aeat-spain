import {
	ICredentialType,
	INodeProperties,
	ICredentialTestRequest,
} from 'n8n-workflow';

export class AeatSpainApi implements ICredentialType {
	name = 'aeatSpainApi';
	displayName = 'AEAT España / Facturación Electrónica';
	documentationUrl = 'https://holded.com/developers';
	properties: INodeProperties[] = [
		{
			displayName: 'Proveedor de Facturación',
			name: 'provider',
			type: 'options',
			options: [
				{ name: 'Holded', value: 'holded' },
				{ name: 'Billin', value: 'billin' },
				{ name: 'Solo Funciones Locales (sin emisión)', value: 'none' },
			],
			default: 'none',
		},
		{
			displayName: 'API Key Holded',
			name: 'holdedApiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			displayOptions: { show: { provider: ['holded'] } },
		},
		{
			displayName: 'API Key Billin',
			name: 'billinApiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			displayOptions: { show: { provider: ['billin'] } },
		},
		{
			displayName: 'NIF/CIF Emisor',
			name: 'nifEmisor',
			type: 'string',
			default: '',
			placeholder: 'B12345678',
			displayOptions: { hide: { provider: ['none'] } },
		},
	];

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.exchangerate-api.com',
			url: '/v4/latest/EUR',
			method: 'GET',
		},
	};
}