import type { ColDef, ICellRendererParams, ICellEditorParams } from 'ag-grid-community';
import dayjs from 'dayjs';

export const formatDueDate = (date?: string) => {
  if (!date) return '-';
  return dayjs(date).format('YYYY-MM-DD HH:mm');
};

export const createColumnDefs = (
  statusRenderer: (params: ICellRendererParams) => JSX.Element,
  statusEditor: (params: ICellEditorParams) => JSX.Element,
  actionsRenderer: (params: ICellRendererParams) => JSX.Element
): ColDef[] => [
  {
    width: 50,
    pinned: 'left',
    lockPosition: true,
    suppressMovable: true,
  },
  {
    headerName: 'Order',
    field: 'order',
    width: 80,
    rowDrag: true,
    sortable: true,
  },
  {
    headerName: 'Title',
    field: 'title',
    flex: 1,
    minWidth: 200,
    sortable: true,
    filter: true,
  },
  {
    headerName: 'Description',
    field: 'description',
    flex: 1,
    minWidth: 200,
    sortable: true,
    filter: true,
    cellRenderer: (params: ICellRendererParams) => params.value || '-',
  },
  {
    headerName: 'Due Date',
    field: 'dueDate',
    width: 180,
    sortable: true,
    filter: 'agDateColumnFilter',
    cellRenderer: (params: ICellRendererParams) => formatDueDate(params.value),
  },
  {
    headerName: 'Status',
    field: 'status',
    width: 150,
    sortable: true,
    filter: true,
    editable: true,
    cellRenderer: statusRenderer,
    cellEditor: statusEditor,
  },
  {
    headerName: 'Actions',
    field: 'actions',
    width: 250,
    cellRenderer: actionsRenderer,
    pinned: 'right',
    lockPosition: true,
    suppressMovable: true,
  },
];
