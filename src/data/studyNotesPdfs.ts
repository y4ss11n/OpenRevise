import type { SubjectKey } from '../types/study';

export interface StudyNotesPdfFile {
  id: string;
  label: string;
  group?: string;
  category: 'Notes' | 'Question Paper' | 'Mark Scheme';
  fileUrl: string;
  fileName: string;
  pages?: number;
}

export interface StudyNotesPdfMeta {
  title: string;
  subtitle: string;
  fileUrl?: string;
  fileName?: string;
  pages?: number;
  files?: StudyNotesPdfFile[];
}

export const STUDY_NOTES_PDFS: Partial<Record<SubjectKey, StudyNotesPdfMeta>> = {
  chemistry: {
    title: 'Cambridge IGCSE Chemistry (0620) Complete Revision Notes',
    subtitle:
      '2026–2028 Core & Extended · All 12 chapters with particle/bonding diagrams, ion tables & worked Paper 4/6 questions',
    fileUrl:
      '/assets/aistudio/Cambridge_IGCSE_Chemistry__0620__Complete_Revision_Notes_8e3aa767.pdf',
    fileName: 'Cambridge_IGCSE_Chemistry_0620_Complete_Revision_Notes.pdf',
    pages: 29,
  },
  biology: {
    title: 'Cambridge IGCSE Biology (0610) Topics 1–3 Question Papers & Mark Schemes (28 PDFs)',
    subtitle:
      'Official CIE Extended Theory & Multiple-Choice booklets covering Classification (1.1–1.5), Organisation of the Organism (2.1–2.3) & Movement In and Out of Cells (3.1–3.2)',
    files: [
      // Topic 1: Characteristics & Classification (10 PDFs)
      {
        id: 'bio_1_1_qp',
        group: 'Topic 1 · Classification (1.1–1.5)',
        label: '1.1 Extended Theory — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/1.1-characteristics_and_classification_of_living_organisms-_igcse-cie-biology_-ext-theory-qp_cce03738.pdf',
        fileName: '1.1-IGCSE-CIE-Biology-Extended-Theory-QP.pdf',
      },
      {
        id: 'bio_1_1_ms',
        group: 'Topic 1 · Classification (1.1–1.5)',
        label: '1.1 Extended Theory — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/1.1-characteristics_and_classification_of_living_organisms-_igcse-cie-biology_-ext-theory-ms_fda2a028.pdf',
        fileName: '1.1-IGCSE-CIE-Biology-Extended-Theory-MS.pdf',
      },
      {
        id: 'bio_1_2_qp',
        group: 'Topic 1 · Classification (1.1–1.5)',
        label: '1.2 Extended Theory — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/1.2-characteristics_and_classification_of_living_organisms-_igcse-cie-biology_-ext-theory-qp_d2aa71ab.pdf',
        fileName: '1.2-IGCSE-CIE-Biology-Extended-Theory-QP.pdf',
      },
      {
        id: 'bio_1_2_ms',
        group: 'Topic 1 · Classification (1.1–1.5)',
        label: '1.2 Extended Theory — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/1.2-characteristics_and_classification_of_living_organisms-_igcse-cie-biology_-ext-theory-ms_aa4e6f88.pdf',
        fileName: '1.2-IGCSE-CIE-Biology-Extended-Theory-MS.pdf',
      },
      {
        id: 'bio_1_3_qp',
        group: 'Topic 1 · Classification (1.1–1.5)',
        label: '1.3 Extended Theory — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/1.3-characteristics_and_classification_of_living_organisms-_igcse-cie-biology_-ext-theory-qp_dbd1fdce.pdf',
        fileName: '1.3-IGCSE-CIE-Biology-Extended-Theory-QP.pdf',
      },
      {
        id: 'bio_1_3_ms',
        group: 'Topic 1 · Classification (1.1–1.5)',
        label: '1.3 Extended Theory — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/1.3-characteristics_and_classification_of_living_organisms-_igcse-cie-biology_-ext-theory-ms_a4e9675c.pdf',
        fileName: '1.3-IGCSE-CIE-Biology-Extended-Theory-MS.pdf',
      },
      {
        id: 'bio_1_4_qp',
        group: 'Topic 1 · Classification (1.1–1.5)',
        label: '1.4 Extended Theory — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/1.4-characteristics_and_classification_of_living_organisms-_igcse-cie-biology_-ext-theory-qp_24119922.pdf',
        fileName: '1.4-IGCSE-CIE-Biology-Extended-Theory-QP.pdf',
      },
      {
        id: 'bio_1_4_ms',
        group: 'Topic 1 · Classification (1.1–1.5)',
        label: '1.4 Extended Theory — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/1.4-characteristics_and_classification_of_living_organisms-_igcse-cie-biology_-ext-theory-ms_7ea5b247.pdf',
        fileName: '1.4-IGCSE-CIE-Biology-Extended-Theory-MS.pdf',
      },
      {
        id: 'bio_1_5_qp',
        group: 'Topic 1 · Classification (1.1–1.5)',
        label: '1.5 Extended Theory — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/1.5-characteristics_and_classification_of_living_organisms-_igcse-cie-biology_-ext-theory-qp_303b959f.pdf',
        fileName: '1.5-IGCSE-CIE-Biology-Extended-Theory-QP.pdf',
      },
      {
        id: 'bio_1_5_ms',
        group: 'Topic 1 · Classification (1.1–1.5)',
        label: '1.5 Extended Theory — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/1.5-characteristics_and_classification_of_living_organisms-_igcse-cie-biology_-ext-theory-ms_894b0035.pdf',
        fileName: '1.5-IGCSE-CIE-Biology-Extended-Theory-MS.pdf',
      },
      // Topic 2: Organisation of the Organism (12 unique PDFs)
      {
        id: 'bio_2_1_ext_qp',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.1 Extended Theory — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/2.1-organisation_of_the_organisms-_igcse-cie-biology_-ext-theory-qp_e956502e.pdf',
        fileName: '2.1-Organisation-of-the-Organism-Ext-Theory-QP.pdf',
      },
      {
        id: 'bio_2_1_ext_ms',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.1 Extended Theory — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/2.1-organisation_of_the_organisms-_igcse-cie-biology_-ext-theory-ms_6ed6a4e0.pdf',
        fileName: '2.1-Organisation-of-the-Organism-Ext-Theory-MS.pdf',
      },
      {
        id: 'bio_2_2_ext_qp',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.2 Extended Theory — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/2.2-organisation_of_the_organisms-_igcse-cie-biology_-ext-theory-qp_24a50843.pdf',
        fileName: '2.2-Organisation-of-the-Organism-Ext-Theory-QP.pdf',
      },
      {
        id: 'bio_2_2_ext_ms',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.2 Extended Theory — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/2.2-organisation_of_the_organisms-_igcse-cie-biology_-ext-theory-ms_80416fd4.pdf',
        fileName: '2.2-Organisation-of-the-Organism-Ext-Theory-MS.pdf',
      },
      {
        id: 'bio_2_3_ext_qp',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.3 Extended Theory — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/2.3-organisation_of_the_organisms-_igcse-cie-biology_-ext-theory-qp_7e612f01.pdf',
        fileName: '2.3-Organisation-of-the-Organism-Ext-Theory-QP.pdf',
      },
      {
        id: 'bio_2_3_ext_ms',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.3 Extended Theory — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/2.3-organisation_of_the_organisms-_igcse-cie-biology_-ext-theory-ms_6f27bf26.pdf',
        fileName: '2.3-Organisation-of-the-Organism-Ext-Theory-MS.pdf',
      },
      {
        id: 'bio_2_1_mcq_qp',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.1 MCQ Booklet (50 Qs) — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/2.1-organisation_of_the_organismsqp_igcse-cie-biology__3913a31f.pdf',
        fileName: '2.1-Organisation-of-the-Organism-MCQ-QP.pdf',
      },
      {
        id: 'bio_2_1_mcq_ms',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.1 MCQ Booklet (50 Qs) — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/2.1_-organisation_of_the_organisms-ms__igcse-cie_biology__75a95335.pdf',
        fileName: '2.1-Organisation-of-the-Organism-MCQ-MS.pdf',
      },
      {
        id: 'bio_2_2_mcq_qp',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.2 MCQ Booklet (50 Qs) — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/2.2-organisation_of_the_organisms-qp_igcse-cie-biology__9c5c3280.pdf',
        fileName: '2.2-Organisation-of-the-Organism-MCQ-QP.pdf',
      },
      {
        id: 'bio_2_2_mcq_ms',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.2 MCQ Booklet (50 Qs) — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/2.2_-organisation_of_the_organisms-ms__igcse-cie_biology__f96f5a5f.pdf',
        fileName: '2.2-Organisation-of-the-Organism-MCQ-MS.pdf',
      },
      {
        id: 'bio_2_3_mcq_qp',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.3 MCQ Booklet (25 Qs) — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/2.3-organisation_of_the_organisms-qp_igcse-cie-biology__e3a7c487.pdf',
        fileName: '2.3-Organisation-of-the-Organism-MCQ-QP.pdf',
      },
      {
        id: 'bio_2_3_mcq_ms',
        group: 'Topic 2 · Organisation of the Organism (2.1–2.3)',
        label: '2.3 MCQ Booklet (25 Qs) — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/2.3_-organisation_of_the_organisms-ms__igcse-cie_biology__49f38c79.pdf',
        fileName: '2.3-Organisation-of-the-Organism-MCQ-MS.pdf',
      },
      // Topic 3: Movement In and Out of Cells (6 PDFs)
      {
        id: 'bio_3_ext_qp',
        group: 'Topic 3 · Movement In & Out of Cells (3.1–3.2)',
        label: '3 Extended Theory — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/3-movement_in_and_out_of_cells-_igcse-cie-biology_-ext-theory-qp_5f2e9364.pdf',
        fileName: '3-Movement-In-and-Out-of-Cells-Ext-Theory-QP.pdf',
      },
      {
        id: 'bio_3_ext_ms',
        group: 'Topic 3 · Movement In & Out of Cells (3.1–3.2)',
        label: '3 Extended Theory — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/3-movement_in_and_out_of_cells-_igcse-cie-biology_-ext-theory-ms_79cfb5db.pdf',
        fileName: '3-Movement-In-and-Out-of-Cells-Ext-Theory-MS.pdf',
      },
      {
        id: 'bio_3_1_mcq_qp',
        group: 'Topic 3 · Movement In & Out of Cells (3.1–3.2)',
        label: '3.1 MCQ Booklet (50 Qs) — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/3.1-movement_in_and_out_of_cells-qp_igcse-cie-biology__44eedb15.pdf',
        fileName: '3.1-Movement-In-and-Out-of-Cells-MCQ-QP.pdf',
      },
      {
        id: 'bio_3_1_mcq_ms',
        group: 'Topic 3 · Movement In & Out of Cells (3.1–3.2)',
        label: '3.1 MCQ Booklet (50 Qs) — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/3.1_-movement_in_and_out_of_cells-ms__igcse-cie_biology__fbfe10d6.pdf',
        fileName: '3.1-Movement-In-and-Out-of-Cells-MCQ-MS.pdf',
      },
      {
        id: 'bio_3_2_mcq_qp',
        group: 'Topic 3 · Movement In & Out of Cells (3.1–3.2)',
        label: '3.2 MCQ Booklet (5 Qs) — Question Paper',
        category: 'Question Paper',
        fileUrl:
          '/assets/aistudio/3.2-movement_in_and_out_of_cells-qp_igcse-cie-biology__0321bb45.pdf',
        fileName: '3.2-Movement-In-and-Out-of-Cells-MCQ-QP.pdf',
      },
      {
        id: 'bio_3_2_mcq_ms',
        group: 'Topic 3 · Movement In & Out of Cells (3.1–3.2)',
        label: '3.2 MCQ Booklet (5 Qs) — Mark Scheme',
        category: 'Mark Scheme',
        fileUrl:
          '/assets/aistudio/3.2_-movement_in_and_out_of_cells-ms__igcse-cie_biology__1__02b1f82b.pdf',
        fileName: '3.2-Movement-In-and-Out-of-Cells-MCQ-MS.pdf',
      },
    ],
  },
};

