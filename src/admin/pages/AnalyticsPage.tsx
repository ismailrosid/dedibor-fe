import React, { useEffect, useState, useCallback } from 'react';
import {
  Users,
  Eye,
  MapPin,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  RefreshCw,
  Loader2,
  TrendingUp,
} from 'lucide-react';
import { analyticsService, type AnalyticsSummary } from '../services/analyticsService';
import toast from 'react-hot-toast';

export const AnalyticsPage: React.FC = () => {
  const [days, setDays] = useState<7 | 14 | 30>(30);
  const [data, setData] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const summary = await analyticsService.getSummary(days);
      setData(summary);
    } catch {
      toast.error('Gagal memuat data analisis pengunjung');
    } finally {
      setLoading(false);
    }
  }, [days]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const maxDailyViews = Math.max(1, ...(data?.daily_trend.map((d) => d.views) ?? [1]));
  const totalDevices = data
    ? data.devices.mobile + data.devices.desktop + data.devices.tablet
    : 0;

  return (
    <div className="space-y-5">
      {/* Header & Period Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-800">Analisis Pengunjung</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Pantau jumlah kunjungan, kota/area asal pengunjung, dan halaman wilayah terpopuler
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
            {([7, 14, 30] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDays(d)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  days === d
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {d} Hari
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={loadData}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {loading && !data ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={26} className="text-blue-500 animate-spin" />
        </div>
      ) : data ? (
        <>
          {/* KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
                <span>Kunjungan Hari Ini</span>
                <Eye size={16} className="text-blue-600" />
              </div>
              <p className="text-2xl font-extrabold text-slate-800">{data.overview.today_views}</p>
              <p className="text-[11px] text-slate-400 mt-1">
                {data.overview.today_visitors} pengunjung unik
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
                <span>Kunjungan ({days} Hari)</span>
                <TrendingUp size={16} className="text-emerald-600" />
              </div>
              <p className="text-2xl font-extrabold text-slate-800">{data.overview.period_views}</p>
              <p className="text-[11px] text-slate-400 mt-1">
                {data.overview.period_visitors} pengunjung unik
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
                <span>Total Pengunjung</span>
                <Users size={16} className="text-violet-600" />
              </div>
              <p className="text-2xl font-extrabold text-slate-800">{data.overview.total_visitors}</p>
              <p className="text-[11px] text-slate-400 mt-1">
                {data.overview.total_views} total halaman dibuka
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
                <span>Area Terbanyak</span>
                <MapPin size={16} className="text-amber-600" />
              </div>
              <p className="text-lg sm:text-xl font-extrabold text-slate-800 truncate">
                {data.top_locations[0]?.city ?? '-'}
              </p>
              <p className="text-[11px] text-slate-400 mt-1 truncate">
                {data.top_locations[0]
                  ? `${data.top_locations[0].views} kunjungan (${data.top_locations[0].region})`
                  : 'Belum ada data lokasi'}
              </p>
            </div>
          </div>

          {/* Daily Trend Bar Chart */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Tren Kunjungan Harian</h3>
                <p className="text-xs text-slate-500">{days} hari terakhir</p>
              </div>
              <span className="text-xs text-slate-400">
                Maks: {maxDailyViews} / hari
              </span>
            </div>

            <div className="flex items-end gap-1 sm:gap-1.5 h-36 pt-4 overflow-x-auto">
              {data.daily_trend.map((d) => {
                const heightPct = d.views > 0 ? Math.max(8, Math.round((d.views / maxDailyViews) * 100)) : 3;
                return (
                  <div
                    key={d.date}
                    className="flex-1 min-w-[14px] flex flex-col items-center gap-1 group"
                    title={`${d.label}: ${d.views} kunjungan (${d.visitors} unik)`}
                  >
                    <div className="w-full flex items-end justify-center h-28">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full max-w-[22px] rounded-t-md transition-all ${
                          d.views > 0
                            ? 'bg-blue-500 group-hover:bg-blue-600'
                            : 'bg-slate-100'
                        }`}
                      />
                    </div>
                    <span className="text-[9px] text-slate-400 truncate max-w-full">
                      {days <= 14 || d.date.endsWith('01') || d.date.endsWith('10') || d.date.endsWith('20') || d.date === data.daily_trend[data.daily_trend.length - 1]?.date
                        ? d.label.split(' ')[0]
                        : ''}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Locations & Top Pages */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Top Locations */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <MapPin size={16} className="text-blue-600" />
                <h3 className="text-sm font-bold text-slate-800">Area / Kota Pengunjung</h3>
              </div>
              {data.top_locations.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">Belum ada data kunjungan.</p>
              ) : (
                <div className="space-y-3">
                  {data.top_locations.map((loc, idx) => {
                    const pct = data.overview.period_views > 0
                      ? Math.round((loc.views / data.overview.period_views) * 100)
                      : 0;
                    return (
                      <div key={`${loc.city}-${idx}`} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-700 truncate">
                            {loc.city}
                            {loc.region && loc.region !== '-' ? `, ${loc.region}` : ''}
                          </span>
                          <span className="text-slate-500 shrink-0 ml-2">
                            {loc.views} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${Math.max(4, pct)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <p className="text-[11px] text-slate-400 mt-4">
                * Lokasi dideteksi otomatis dari IP pengunjung (akurasi tingkat kota/provinsi).
              </p>
            </div>

            {/* Top Pages */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Globe size={16} className="text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-800">Halaman Paling Sering Dibuka</h3>
              </div>
              {data.top_pages.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">Belum ada data halaman.</p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {data.top_pages.map((p) => (
                    <div key={p.path} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-slate-700 truncate">{p.path}</span>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-slate-400">{p.visitors} unik</span>
                        <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">
                          {p.views}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Devices & Referrers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
              <h3 className="text-sm font-bold text-slate-800 mb-3">Perangkat Pengunjung</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
                  <Smartphone size={18} className="mx-auto text-blue-600 mb-1" />
                  <p className="text-lg font-bold text-slate-800">{data.devices.mobile}</p>
                  <p className="text-[11px] text-slate-500">
                    HP ({totalDevices ? Math.round((data.devices.mobile / totalDevices) * 100) : 0}%)
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
                  <Monitor size={18} className="mx-auto text-emerald-600 mb-1" />
                  <p className="text-lg font-bold text-slate-800">{data.devices.desktop}</p>
                  <p className="text-[11px] text-slate-500">
                    Desktop ({totalDevices ? Math.round((data.devices.desktop / totalDevices) * 100) : 0}%)
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
                  <Tablet size={18} className="mx-auto text-amber-600 mb-1" />
                  <p className="text-lg font-bold text-slate-800">{data.devices.tablet}</p>
                  <p className="text-[11px] text-slate-500">
                    Tablet ({totalDevices ? Math.round((data.devices.tablet / totalDevices) * 100) : 0}%)
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
              <h3 className="text-sm font-bold text-slate-800 mb-3">Sumber Kunjungan</h3>
              {data.referrers.length === 0 ? (
                <p className="text-xs text-slate-400 py-4 text-center">Belum ada data sumber.</p>
              ) : (
                <div className="space-y-2">
                  {data.referrers.map((r) => (
                    <div key={r.source} className="flex items-center justify-between text-xs py-1">
                      <span className="font-medium text-slate-700 truncate">{r.source}</span>
                      <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">
                        {r.views}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Recent Visits Log */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-4 sm:px-5 py-3.5 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-800">Kunjungan Terbaru</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Waktu</th>
                    <th className="px-4 py-2.5 font-semibold">Halaman</th>
                    <th className="px-4 py-2.5 font-semibold">Kota / Area</th>
                    <th className="px-4 py-2.5 font-semibold">Perangkat</th>
                    <th className="px-4 py-2.5 font-semibold">Sumber</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.recent_visits.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-slate-400">
                        Belum ada kunjungan tercatat.
                      </td>
                    </tr>
                  ) : (
                    data.recent_visits.map((v) => (
                      <tr key={v.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-2.5 text-slate-500 whitespace-nowrap">
                          {new Date(v.created_at).toLocaleString('id-ID', {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-slate-700">{v.path}</td>
                        <td className="px-4 py-2.5 text-slate-700">
                          {v.city || 'Tidak Diketahui'}
                          {v.region && v.region !== '-' ? `, ${v.region}` : ''}
                        </td>
                        <td className="px-4 py-2.5 capitalize text-slate-600">{v.device_type}</td>
                        <td className="px-4 py-2.5 text-slate-500">{v.referrer || 'Langsung'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
};
