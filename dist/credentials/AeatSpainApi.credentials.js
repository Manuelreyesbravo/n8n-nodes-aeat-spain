"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AeatSpainApi = void 0;
class AeatSpainApi {
    constructor() {
        this.name = 'aeatSpainApi';
        this.displayName = 'AEAT España / Facturación Electrónica';
        this.documentationUrl = 'https://holded.com/developers';
        this.properties = [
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
        this.test = {
            request: {
                baseURL: 'https://api.exchangerate-api.com',
                url: '/v4/latest/EUR',
                method: 'GET',
            },
        };
    }
}
exports.AeatSpainApi = AeatSpainApi;
