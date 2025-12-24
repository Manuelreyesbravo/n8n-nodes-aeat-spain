"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AeatSpain = void 0;
// Tabla de letras para NIF
const letrasNif = 'TRWAGMYFPDXBNJZSQVHLCKE';
// Funciones NIF/CIF/NIE
function validarNif(nif) {
    const nifLimpio = nif.toUpperCase().replace(/[-\s]/g, '');
    if (!/^\d{8}[A-Z]$/.test(nifLimpio)) {
        return { valido: false, nif: nifLimpio, tipo: 'NIF', mensaje: 'Formato NIF inválido (8 dígitos + letra)' };
    }
    const numero = parseInt(nifLimpio.substring(0, 8));
    const letra = nifLimpio.charAt(8);
    const letraCalculada = letrasNif[numero % 23];
    if (letra !== letraCalculada) {
        return { valido: false, nif: nifLimpio, tipo: 'NIF', mensaje: `Letra incorrecta. Debería ser: ${letraCalculada}` };
    }
    return { valido: true, nif: nifLimpio, tipo: 'NIF - Persona Física', mensaje: 'NIF válido' };
}
function validarCif(cif) {
    const cifLimpio = cif.toUpperCase().replace(/[-\s]/g, '');
    if (!/^[ABCDEFGHJKLMNPQRSUVW]\d{7}[0-9A-J]$/.test(cifLimpio)) {
        return { valido: false, cif: cifLimpio, tipo: 'CIF', mensaje: 'Formato CIF inválido' };
    }
    const letraInicial = cifLimpio.charAt(0);
    const digitos = cifLimpio.substring(1, 8);
    const control = cifLimpio.charAt(8);
    // Calcular dígito de control
    let sumaPares = 0;
    let sumaImpares = 0;
    for (let i = 0; i < 7; i++) {
        const digito = parseInt(digitos.charAt(i));
        if (i % 2 === 0) {
            // Posición impar (1, 3, 5, 7)
            const doble = digito * 2;
            sumaImpares += doble > 9 ? doble - 9 : doble;
        }
        else {
            // Posición par (2, 4, 6)
            sumaPares += digito;
        }
    }
    const sumaTotal = sumaPares + sumaImpares;
    const digitoControl = (10 - (sumaTotal % 10)) % 10;
    const letraControl = 'JABCDEFGHI'[digitoControl];
    // Organizaciones que usan letra
    const usanLetra = ['K', 'P', 'Q', 'S', 'N', 'W'];
    // Organizaciones que usan número
    const usanNumero = ['A', 'B', 'E', 'H'];
    let controlValido = false;
    if (usanLetra.includes(letraInicial)) {
        controlValido = control === letraControl;
    }
    else if (usanNumero.includes(letraInicial)) {
        controlValido = control === digitoControl.toString();
    }
    else {
        controlValido = control === digitoControl.toString() || control === letraControl;
    }
    if (!controlValido) {
        return { valido: false, cif: cifLimpio, tipo: 'CIF', mensaje: 'Dígito de control inválido' };
    }
    // Determinar tipo de organización
    const tiposOrg = {
        'A': 'Sociedad Anónima',
        'B': 'Sociedad Limitada',
        'C': 'Sociedad Colectiva',
        'D': 'Sociedad Comanditaria',
        'E': 'Comunidad de Bienes',
        'F': 'Sociedad Cooperativa',
        'G': 'Asociación',
        'H': 'Comunidad de Propietarios',
        'J': 'Sociedad Civil',
        'K': 'Español menor de 14 años',
        'L': 'Español residente en extranjero',
        'M': 'NIF extranjero sin NIE',
        'N': 'Entidad Extranjera',
        'P': 'Corporación Local',
        'Q': 'Organismo Público',
        'R': 'Congregación Religiosa',
        'S': 'Órgano Administración Estado',
        'U': 'Unión Temporal de Empresas',
        'V': 'Otros tipos',
        'W': 'Establecimiento permanente',
    };
    return {
        valido: true,
        cif: cifLimpio,
        tipo: `CIF - ${tiposOrg[letraInicial] || 'Persona Jurídica'}`,
        mensaje: 'CIF válido'
    };
}
function validarNie(nie) {
    const nieLimpio = nie.toUpperCase().replace(/[-\s]/g, '');
    if (!/^[XYZ]\d{7}[A-Z]$/.test(nieLimpio)) {
        return { valido: false, nie: nieLimpio, tipo: 'NIE', mensaje: 'Formato NIE inválido (X/Y/Z + 7 dígitos + letra)' };
    }
    // Convertir letra inicial a número
    let nieNumerico = nieLimpio;
    if (nieLimpio.charAt(0) === 'X')
        nieNumerico = '0' + nieLimpio.substring(1);
    else if (nieLimpio.charAt(0) === 'Y')
        nieNumerico = '1' + nieLimpio.substring(1);
    else if (nieLimpio.charAt(0) === 'Z')
        nieNumerico = '2' + nieLimpio.substring(1);
    const numero = parseInt(nieNumerico.substring(0, 8));
    const letra = nieLimpio.charAt(8);
    const letraCalculada = letrasNif[numero % 23];
    if (letra !== letraCalculada) {
        return { valido: false, nie: nieLimpio, tipo: 'NIE', mensaje: `Letra incorrecta. Debería ser: ${letraCalculada}` };
    }
    return { valido: true, nie: nieLimpio, tipo: 'NIE - Extranjero Residente', mensaje: 'NIE válido' };
}
function detectarTipo(documento) {
    const docLimpio = documento.toUpperCase().replace(/[-\s]/g, '');
    if (/^\d{8}[A-Z]$/.test(docLimpio)) {
        const resultado = validarNif(docLimpio);
        return { documento: docLimpio, tipo: 'NIF', valido: resultado.valido };
    }
    else if (/^[XYZ]\d{7}[A-Z]$/.test(docLimpio)) {
        const resultado = validarNie(docLimpio);
        return { documento: docLimpio, tipo: 'NIE', valido: resultado.valido };
    }
    else if (/^[A-W]\d{7}[0-9A-J]$/.test(docLimpio)) {
        const resultado = validarCif(docLimpio);
        return { documento: docLimpio, tipo: 'CIF', valido: resultado.valido };
    }
    return { documento: docLimpio, tipo: 'Desconocido', valido: false };
}
function formatearDocumento(documento) {
    return documento.toUpperCase().replace(/[^A-Z0-9]/g, '');
}
// Funciones Indicadores
async function obtenerTipoCambioEur(that) {
    var _a, _b;
    try {
        const response = await that.helpers.httpRequest({
            method: 'GET',
            url: 'https://api.exchangerate-api.com/v4/latest/EUR',
            json: true,
        });
        const data = response;
        return {
            indicador: 'Tipo de Cambio EUR',
            eur_usd: ((_a = data.rates) === null || _a === void 0 ? void 0 : _a.USD) || 1.08,
            eur_gbp: ((_b = data.rates) === null || _b === void 0 ? void 0 : _b.GBP) || 0.86,
            fecha: new Date().toISOString().split('T')[0],
            fuente: 'Exchange Rate API',
        };
    }
    catch {
        return {
            indicador: 'Tipo de Cambio EUR',
            eur_usd: 1.08,
            eur_gbp: 0.86,
            fecha: new Date().toISOString().split('T')[0],
            fuente: 'Estimado',
        };
    }
}
async function obtenerIprem(that) {
    // IPREM 2025: 600€/mes (valor oficial BOE)
    return {
        indicador: 'IPREM',
        mensual: 600,
        anual_12_pagas: 7200,
        anual_14_pagas: 8400,
        año: 2025,
        fuente: 'BOE',
        nota: 'Indicador Público de Renta de Efectos Múltiples',
    };
}
async function obtenerSmi(that) {
    // SMI 2025: 1.184€/mes (14 pagas)
    return {
        indicador: 'SMI',
        mensual: 1184,
        anual_14_pagas: 16576,
        diario: 39.47,
        año: 2025,
        fuente: 'BOE',
        nota: 'Salario Mínimo Interprofesional',
    };
}
function convertirIpremEuros(iprem, valorIpremMensual) {
    return {
        iprem,
        valorIpremMensual,
        euros: Math.round(iprem * valorIpremMensual * 100) / 100,
        fecha: new Date().toISOString().split('T')[0],
    };
}
function convertirEurosIprem(euros, valorIpremMensual) {
    return {
        euros,
        valorIpremMensual,
        iprem: Math.round((euros / valorIpremMensual) * 100) / 100,
        fecha: new Date().toISOString().split('T')[0],
    };
}
// Función para emitir factura
async function emitirFactura(that, provider, apiKey, tipoFactura, datos) {
    if (provider === 'none') {
        throw new Error('Configura credenciales de Holded o Billin para emitir facturas');
    }
    if (provider === 'holded') {
        const response = await that.helpers.httpRequest({
            method: 'POST',
            url: 'https://api.holded.com/api/invoicing/v1/documents/invoice',
            headers: {
                'key': apiKey,
                'Content-Type': 'application/json',
            },
            body: {
                contactId: datos.contactId,
                desc: datos.descripcion,
                items: datos.items,
            },
            json: true,
        });
        return response;
    }
    throw new Error(`Proveedor ${provider} no implementado`);
}
class AeatSpain {
    constructor() {
        this.description = {
            displayName: 'AEAT España',
            name: 'aeatSpain',
            icon: 'file:aeat.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
            description: 'Facturación Electrónica España - NIF/CIF/NIE, IPREM, SMI',
            defaults: {
                name: 'AEAT España',
            },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [
                {
                    name: 'aeatSpainApi',
                    required: false,
                },
            ],
            properties: [
                {
                    displayName: 'Recurso',
                    name: 'resource',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        { name: 'NIF/CIF/NIE', value: 'documento' },
                        { name: 'Indicadores', value: 'indicadores' },
                        { name: 'Emitir Factura', value: 'factura' },
                    ],
                    default: 'documento',
                },
                // Operaciones NIF/CIF/NIE
                {
                    displayName: 'Operación',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['documento'] } },
                    options: [
                        { name: 'Validar NIF', value: 'validar_nif', description: 'Validar NIF persona física', action: 'Validar NIF' },
                        { name: 'Validar CIF', value: 'validar_cif', description: 'Validar CIF persona jurídica', action: 'Validar CIF' },
                        { name: 'Validar NIE', value: 'validar_nie', description: 'Validar NIE extranjero', action: 'Validar NIE' },
                        { name: 'Detectar Tipo', value: 'detectar', description: 'Detectar tipo de documento', action: 'Detectar tipo' },
                        { name: 'Formatear', value: 'formatear', description: 'Limpiar y formatear', action: 'Formatear documento' },
                    ],
                    default: 'validar_nif',
                },
                {
                    displayName: 'NIF',
                    name: 'nif',
                    type: 'string',
                    default: '',
                    placeholder: '12345678Z',
                    required: true,
                    displayOptions: { show: { resource: ['documento'], operation: ['validar_nif'] } },
                },
                {
                    displayName: 'CIF',
                    name: 'cif',
                    type: 'string',
                    default: '',
                    placeholder: 'B12345678',
                    required: true,
                    displayOptions: { show: { resource: ['documento'], operation: ['validar_cif'] } },
                },
                {
                    displayName: 'NIE',
                    name: 'nie',
                    type: 'string',
                    default: '',
                    placeholder: 'X1234567L',
                    required: true,
                    displayOptions: { show: { resource: ['documento'], operation: ['validar_nie'] } },
                },
                {
                    displayName: 'Documento',
                    name: 'documento',
                    type: 'string',
                    default: '',
                    placeholder: 'NIF, CIF o NIE',
                    required: true,
                    displayOptions: { show: { resource: ['documento'], operation: ['detectar', 'formatear'] } },
                },
                // Operaciones Indicadores
                {
                    displayName: 'Operación',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['indicadores'] } },
                    options: [
                        { name: 'Tipo Cambio EUR', value: 'tipo_cambio', description: 'EUR vs USD/GBP', action: 'Obtener tipo cambio' },
                        { name: 'IPREM', value: 'iprem', description: 'Indicador Público de Renta', action: 'Obtener IPREM' },
                        { name: 'SMI', value: 'smi', description: 'Salario Mínimo Interprofesional', action: 'Obtener SMI' },
                        { name: 'IPREM a Euros', value: 'iprem_euros', description: 'Convertir IPREM a Euros', action: 'Convertir IPREM a Euros' },
                        { name: 'Euros a IPREM', value: 'euros_iprem', description: 'Convertir Euros a IPREM', action: 'Convertir Euros a IPREM' },
                    ],
                    default: 'iprem',
                },
                {
                    displayName: 'Monto IPREM',
                    name: 'montoIprem',
                    type: 'number',
                    default: 3,
                    displayOptions: { show: { resource: ['indicadores'], operation: ['iprem_euros'] } },
                },
                {
                    displayName: 'Monto Euros',
                    name: 'montoEuros',
                    type: 'number',
                    default: 1800,
                    displayOptions: { show: { resource: ['indicadores'], operation: ['euros_iprem'] } },
                },
                // Operaciones Factura
                {
                    displayName: 'Operación',
                    name: 'operation',
                    type: 'options',
                    noDataExpression: true,
                    displayOptions: { show: { resource: ['factura'] } },
                    options: [
                        { name: 'Factura Ordinaria', value: 'ordinaria', description: 'Factura estándar', action: 'Emitir Factura Ordinaria' },
                        { name: 'Factura Simplificada', value: 'simplificada', description: 'Ticket/Recibo', action: 'Emitir Factura Simplificada' },
                        { name: 'Factura Rectificativa', value: 'rectificativa', description: 'Corrige factura anterior', action: 'Emitir Factura Rectificativa' },
                    ],
                    default: 'ordinaria',
                },
                {
                    displayName: 'NIF/CIF Cliente',
                    name: 'nifCliente',
                    type: 'string',
                    default: '',
                    placeholder: '12345678Z o B12345678',
                    displayOptions: { show: { resource: ['factura'] } },
                },
                {
                    displayName: 'Nombre/Razón Social',
                    name: 'razonSocial',
                    type: 'string',
                    default: '',
                    placeholder: 'Empresa S.L.',
                    displayOptions: { show: { resource: ['factura'] } },
                },
                {
                    displayName: 'Base Imponible',
                    name: 'baseImponible',
                    type: 'number',
                    default: 0,
                    displayOptions: { show: { resource: ['factura'] } },
                },
                {
                    displayName: 'IVA (%)',
                    name: 'tipoIva',
                    type: 'options',
                    options: [
                        { name: '21% - General', value: 21 },
                        { name: '10% - Reducido', value: 10 },
                        { name: '4% - Superreducido', value: 4 },
                        { name: '0% - Exento', value: 0 },
                    ],
                    default: 21,
                    displayOptions: { show: { resource: ['factura'] } },
                },
            ],
        };
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        const resource = this.getNodeParameter('resource', 0);
        const operation = this.getNodeParameter('operation', 0);
        for (let i = 0; i < items.length; i++) {
            let result = {};
            try {
                // NIF/CIF/NIE
                if (resource === 'documento') {
                    if (operation === 'validar_nif') {
                        const nif = this.getNodeParameter('nif', i);
                        result = validarNif(nif);
                    }
                    else if (operation === 'validar_cif') {
                        const cif = this.getNodeParameter('cif', i);
                        result = validarCif(cif);
                    }
                    else if (operation === 'validar_nie') {
                        const nie = this.getNodeParameter('nie', i);
                        result = validarNie(nie);
                    }
                    else if (operation === 'detectar') {
                        const documento = this.getNodeParameter('documento', i);
                        result = detectarTipo(documento);
                    }
                    else if (operation === 'formatear') {
                        const documento = this.getNodeParameter('documento', i);
                        result = { documento: formatearDocumento(documento) };
                    }
                }
                // Indicadores
                else if (resource === 'indicadores') {
                    if (operation === 'tipo_cambio') {
                        result = await obtenerTipoCambioEur(this);
                    }
                    else if (operation === 'iprem') {
                        result = await obtenerIprem(this);
                    }
                    else if (operation === 'smi') {
                        result = await obtenerSmi(this);
                    }
                    else if (operation === 'iprem_euros') {
                        const montoIprem = this.getNodeParameter('montoIprem', i);
                        const iprem = await obtenerIprem(this);
                        result = convertirIpremEuros(montoIprem, iprem.mensual);
                    }
                    else if (operation === 'euros_iprem') {
                        const montoEuros = this.getNodeParameter('montoEuros', i);
                        const iprem = await obtenerIprem(this);
                        result = convertirEurosIprem(montoEuros, iprem.mensual);
                    }
                }
                // Factura
                else if (resource === 'factura') {
                    const credentials = await this.getCredentials('aeatSpainApi').catch(() => null);
                    if (!credentials || credentials.provider === 'none') {
                        throw new Error('Configura credenciales de Holded o Billin para emitir facturas');
                    }
                    const datos = {
                        nifCliente: this.getNodeParameter('nifCliente', i),
                        razonSocial: this.getNodeParameter('razonSocial', i),
                        baseImponible: this.getNodeParameter('baseImponible', i),
                        tipoIva: this.getNodeParameter('tipoIva', i),
                    };
                    result = await emitirFactura(this, credentials.provider, credentials.holdedApiKey, operation, datos);
                }
                returnData.push({ json: result });
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({ json: { error: error.message } });
                    continue;
                }
                throw error;
            }
        }
        return [returnData];
    }
}
exports.AeatSpain = AeatSpain;
