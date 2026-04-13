// APPROVAL LIST
export interface ApprovalBmList {
    id: string
    appId: string;
    branchName: string;
    status: string;
    namaKonsumen: string;
    createdDate: string;
}
// SUMMARY TAB
export interface SummaryData {
    konsumenInfo: KonsumenInfo;
    summaryAwal: SummaryAwal;
    summaryPerubahan: SummaryPerubahan[];
    summaryPrescreening: SummaryPrescreening;
    profileKonsumen: ProfileKonsumen;
    analisa5C: Analisa5C;
    penyimpangan: Penyimpangan[];
    hasilAnalisaBM: HasilAnalisaBm;
    hasilAnalisaCA: HasilAnalisaCA;
    keteranganCMO: KeteranganCMO;
}

export interface KonsumenInfo {
    id?: string;
    konsumenName: string;
    cmoName: string;
    bmNmae: string;
    cabangName: string;
    kcuName: string;
    status: string;
}

export interface SummaryAwal {
    ph: string;
    historyOvd: string;
}

export interface SummaryPerubahan {
    perubahan: string
    before: string;
    after: string;
}

export interface SummaryPrescreening {
    KYC: string;
    engineScoring: string;
    kodePos: string;
}

export interface ProfileKonsumen {
    dataKonsumen: any[];
    dataPekerjaan: any[];
    summaryPefindo: any[];
    historyRO: any[];
    dataPengajuanKredit: any[];
    dataPenghasilan: any[];
}

export interface Analisa5C {
    character: string;
    capacity: string;
    capital: string;
    collateral: string;
    condition: string;
    kesimpulan: string;
}

export interface Penyimpangan {
    kode: string;
    keterangan: string;
}

export interface HasilAnalisaBm {
    form5C: string;
    formEDD: string;
}

export interface HasilAnalisaCA {
    status: string;
    keterangan: string;
    dokumen: string;
}

export interface KeteranganCMO {
    keterangan: string;
}

// HISTORY TAB
export interface HistoryData {

}

// PRESCREENING TAB
export interface PrescreeningData {

}

// MATCHING KENDARAAN TAB
export interface MatchingKendaraanData {

}

// DETAIL PENGAJUAN TAB
export interface DetailPengajuanData {

}

// STATE MODEL
export interface ApprovalBmStateModel {
    list: ApprovalBmList[];
    summary: SummaryData | null;
    history: HistoryData[];
    prescreening: PrescreeningData | null;
    matching: MatchingKendaraanData | null;
    detailPengajuan: DetailPengajuanData | null;
    activeTab: 'summary' | 'prescreening' | 'matching-kendaraan' | 'detail-pengajuan';
    loading: boolean;
    error: string | null;
}
