"use server"


interface EspecificoItem {
  IDSEQ: number,
  IDLOCAL: string,
  PRODUTO: string,
  EAN: string,
  QTD: number,
  FATOR: number,
  LIBERADO: string,
  IGNORADA: string,
  TOTAL: number
}

export interface DashboardData {
  inventoryProgress: number; 
  releasedAddresses: {
    released: number;
    blocked: number;
  };
  countingSpeed: { time: string; itemsPerMin: number }[];
  totalItemsCounted: { time: string; total: number }[];
  deviationPercentage: number;
  audit: {
    firstCount: { category: string; value: number }[];
    secondCount: { category: string; value: number }[];
    thirdCount: { category: string; value: number }[];
  };
}

export interface DashboardDataApi {
  percent_liberados: number;
  percent_ignorados: number;
  percent_divergencia_com_duas_contagens: number;
}

export async function fetchDashboardData(): Promise<DashboardData> {
  try {
    const res = await fetch('http://192.168.20.148:8000/dashboard')

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    const apiData: DashboardData = await res.json();
    let block = 4

    return {
      inventoryProgress: apiData.percent_liberados,
      releasedAddresses: {
        released: apiData.total_enderecos,
        blocked: apiData.totalnao,
      },
      countingSpeed: [
        { time: '08:00', itemsPerMin: 45 },
        { time: '09:00', itemsPerMin: 120 },
        { time: '10:00', itemsPerMin: 145 },
        { time: '11:00', itemsPerMin: 110 },
        { time: '12:00', itemsPerMin: 60 },
        { time: '13:00', itemsPerMin: 130 },
        { time: '14:00', itemsPerMin: 155 },
      ],
      totalItemsCounted: [
        { time: '08:00', total: 0 },
        { time: '09:00', total: 5400 },
        { time: '10:00', total: 12300 },
        { time: '11:00', total: 18500 },
        { time: '12:00', total: 21000 },
        { time: '13:00', total: 28000 },
        { time: '14:00', total: 36500 },
      ],
      deviationPercentage: apiData.percent_divergencia_com_duas_contagens,
      audit: {
        firstCount: [
          { category: 'Correto', value: apiData.percent_1_contagem },
        ],
        secondCount: [
          { category: 'Correto', value: apiData.percent_2_contagem },
        ],
        thirdCount: [
          { category: 'Correto', value: apiData.percent_3_contagem },
        ],
      },
    };

  } catch (error) {
    console.error("Failed to fetch inventory counts:", error);
    return [];
  }
}

export interface InventoryCount {
  index: number,
  idseq: number;
  idlocal: string;
  sku: string;
  barra: string;
  qtd: number;
  fator: number;
  liberado: string;
  ignorada: string;
  descricao?: string;
  total?: number;
}

interface ApiInventoryItem {
  DATAINICIO: number;
  DATAFINALIZACAO: number;
  PRODUTO: string;
  EAN: string;
  SITUACAO: string;
  LOCALVAZIO: string;
  CONTAGEM1: number | null;
  DATACONTAGEM1: number | null;
  CONTAGEM2: number | null;
  DATACONTAGEM2: number | null;
  CONTAGEM3: number | null;
  DATACONTAGEM3: number | null;
  IDLOCAL: string;
  IDPRODUTO: number;
  SALDOANTERIOR: number;
}

export async function fetchInventoryCounts(): Promise<InventoryCount[]> {
  try {
    const res = await fetch('http://192.168.20.148:8000/enviar-dados')

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }
    const apiData: ApiInventoryItem[] = await res.json();

    return apiData.map((item, index) => ({
      idseq: index + 1,
      idlocal: item.IDLOCAL,
      sku: String(item.PRODUTO),
      barra: item.EAN,
      qtd: item.CONTAGEM1 ?? 0,
      fator: 1,
      liberado: item.SITUACAO === 'LIBERADA' ? 'S' : 'N',
      ignorada: item.SITUACAO === 'IGNORADA' ? 'S' : 'N',
      descricao: item.PRODUTO
    }));

  } catch (error) {
    console.error("Failed to fetch inventory counts:", error);
    return [];
  }
}

export async function fetchInventoryItemsByLocal(idlocal: string): Promise<EspecificoItem[]> {
  try {
    const res = await fetch(`http://192.168.20.148:8000/especifico/${idlocal}`)

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    const apiData: EspecificoItem[] = await res.json();
    console.log(apiData)

    return apiData.map((item, index) => ({
      index: index + 1,
      idseq: item.IDSEQ,
      idlocal: item.IDLOCAL,
      sku: item.PRODUTO,
      barra: item.EAN,
      qtd: item.QTD,
      fator: item.FATOR,
      total: item.TOTAL,
      liberado: item.LIBERADO,
      ignorada: item.IGNORADA,
    }))
  } catch (error) {
    console.error("Failed to fetch inventory counts:", error);
    return [];
  }
}