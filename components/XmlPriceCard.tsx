import React from 'react';

interface XmlPriceCardProps {
  price: number;
  onCopy: (text: string) => void;
}

const formatTry = (val: number) =>
  new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 2 }).format(val);

const copyValue = (val: number) => val.toFixed(2).replace('.', ',');

export const XmlPriceCard: React.FC<XmlPriceCardProps> = ({ price, onCopy }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-4 transition-all duration-200 hover:shadow-md hover:border-slate-300">
      <div className="p-4 md:p-6 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">XML Fiyatı</h3>
          <span className="text-xs text-slate-500 block mb-1">Maliyet × KDV × firma genel gideri</span>
          <span className="text-xl font-bold text-brand-600">{formatTry(price)}</span>
        </div>
        <button
          onClick={() => onCopy(copyValue(price))}
          className="min-h-[44px] inline-flex items-center px-3 py-2.5 md:py-2 border border-slate-300 shadow-sm text-xs font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 hover:border-brand-300 hover:text-brand-600 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-brand-500"
        >
          <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Kopyala
        </button>
      </div>
    </div>
  );
};
