'use client';

import { useState, useEffect } from 'react';
import { formatFCFA, formatDateFr } from '@/lib/formatters';
import { Plus, Truck, Car, Users, Calendar, CheckCircle, XCircle, MoreHorizontal, Edit, Trash2, Search, Filter, Download, Eye, AlertTriangle, Loader2, ArrowLeft, ArrowRight, ChevronDown, Settings, Shield, CreditCard, MapPin, Phone, Mail, Package, DollarSign, Clock, BarChart2, TrendingUp, TrendingDown, Minus, Heart, X, Image, Upload, Globe, X as XIcon } from 'lucide-react';
import { validateImageFile, validateImageUrl, compressImageToBase64 } from '@/lib/image-compression';

const CATEGORY_COLORS: Record<string, string> = {
  'SUV': 'bg-green-100 text-green-700',
  'Pick-up 4x4': 'bg-amber-100 text-amber-700',
  'Van VIP': 'bg-purple-100 text-purple-700',
  'Citadine': 'bg-blue-100 text-blue-700',
  'Berline': 'bg-slate-100 text-slate-700',
};

const STATUS_COLORS: Record<string, string> = {
  'AVAILABLE': 'bg-emerald-100 text-emerald-700',
  'RENTED': 'bg-sky-100 text-sky-700',
  'MAINTENANCE': 'bg-amber-100 text-amber-700',
  'PENDING': 'bg-amber-100 text-amber-700',
  'CONFIRMED': 'bg-sky-100 text-sky-700',
  'ACTIVE': 'bg-emerald-100 text-emerald-700',
  'COMPLETED': 'bg-slate-100 text-slate-700',
  'CANCELLED': 'bg-rose-100 text-rose-700',
};

const STATUS_LABELS: Record<string, string> = {
  'AVAILABLE': 'Disponible',
  'RENTED': 'En location',
  'MAINTENANCE': 'Maintenance',
  'PENDING': 'En attente',
  'CONFIRMED': 'Confirmée',
  'ACTIVE': 'En cours',
  'COMPLETED': 'Terminée',
  'CANCELLED': 'Annulée',
};

function AdminNav({ activeTab, onTabChange }: { activeTab: 'dashboard' | 'vehicles' | 'bookings'; onTabChange: (tab: 'dashboard' | 'vehicles' | 'bookings') => void }) {
  const tabs: { id: 'dashboard' | 'vehicles' | 'bookings'; label: string; icon: any }[] = [
    { id: 'dashboard', label: 'Tableau de bord', icon: BarChart2 },
    { id: 'vehicles', label: 'Gestion Flotte', icon: Car },
    { id: 'bookings', label: 'Réservations', icon: Calendar },
  ];

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-16 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                activeTab === tab.id
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20'
                  : 'text-slate-600 hover:bg-sky-50 hover:text-sky-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function KPICard({ title, value, change, icon: Icon, color }: { title: string; value: string; change?: string; icon: React.FC<{className?: string}>; color: string }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <p className="text-3xl font-black text-slate-900">{value}</p>
          {change && (
            <p className="text-sm text-emerald-600 mt-1 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" /> {change}
            </p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'vehicles' | 'bookings'>('dashboard');
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    revenue: 0,
    bookingsCount: 0,
    activeRentals: 0,
    availableVehicles: 0,
  });

  // Vehicle modal state
  const [showVehicleModal, setShowVehicleModal] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<any>(null);
  const [vehicleForm, setVehicleForm] = useState({
    name: '', brand: '', model: '', year: new Date().getFullYear(),
    category: 'SUV', transmission: 'Automatique', fuelType: 'Essence',
    seats: 5, dailyRate: 0, withDriverRate: 0,
    imageUrl: '', features: '', status: 'AVAILABLE', licensePlate: '',
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageUploading, setImageUploading] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [imageSource, setImageSource] = useState<'file' | 'url'>('file'); // Track if image came from file or URL

  // Booking filters
  const [bookingFilter, setBookingFilter] = useState('all');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [vehiclesRes, bookingsRes, statsRes] = await Promise.all([
        fetch('/api/admin/vehicles'),
        fetch('/api/admin/bookings'),
        fetch('/api/admin/stats'),
      ]);

      if (vehiclesRes.ok) setVehicles(await vehiclesRes.json());
      if (bookingsRes.ok) setBookings(await bookingsRes.json());
      if (statsRes.ok) setStats(await statsRes.json());
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVehicleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingVehicle ? 'PUT' : 'POST';
    const url = editingVehicle ? `/api/admin/vehicles/${editingVehicle.id}` : '/api/admin/vehicles';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vehicleForm),
      });

      if (res.ok) {
        setShowVehicleModal(false);
        setEditingVehicle(null);
        resetVehicleForm();
        fetchData();
      } else {
        alert('Erreur lors de la sauvegarde');
      }
    } catch (error) {
      alert('Erreur réseau');
    }
  };

  const handleDeleteVehicle = async (id: string) => {
    if (!confirm('Supprimer ce véhicule définitivement ?')) return;
    try {
      const res = await fetch(`/api/admin/vehicles/${id}`, { method: 'DELETE' });
      if (res.ok) fetchData();
    } catch (error) {
      alert('Erreur lors de la suppression');
    }
  };

  const handleStatusChange = async (id: string, currentStatus: string) => {
    const statuses = ['AVAILABLE', 'RENTED', 'MAINTENANCE'];
    const nextStatus = statuses[(statuses.indexOf(currentStatus) + 1) % statuses.length];

    try {
      const res = await fetch(`/api/admin/vehicles/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) fetchData();
    } catch (error) {
      alert('Erreur lors du changement de statut');
    }
  };

  const handleBookingAction = async (id: string, action: 'confirm' | 'cancel' | 'complete') => {
    const statusMap = { confirm: 'CONFIRMED', cancel: 'CANCELLED', complete: 'COMPLETED' };
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: statusMap[action] }),
      });
      if (res.ok) fetchData();
    } catch (error) {
      alert('Erreur lors de la mise à jour');
    }
  };

  // Image handling
  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      setImageError(validation.error || 'Fichier invalide');
      return;
    }

    setImageError(null);
    setImageUploading(true);
    setImageSource('file');

    try {
      const base64 = await compressImageToBase64(file);
      setImagePreview(base64);
      setVehicleForm(prev => ({ ...prev, imageUrl: base64 }));
    } catch (err) {
      setImageError('Erreur lors de la compression de l\'image');
      console.error(err);
    } finally {
      setImageUploading(false);
    }
  };

  const handleImageUrlChange = (url: string) => {
    const validation = validateImageUrl(url);
    if (!validation.valid && url.trim() !== '') {
      setImageError(validation.error || 'URL invalide');
      return;
    }
    setImageError(null);
    setImageSource('url');
    if (url.trim()) {
      setImagePreview(url);
      setVehicleForm(prev => ({ ...prev, imageUrl: url }));
    } else {
      setImagePreview(null);
      setVehicleForm(prev => ({ ...prev, imageUrl: '' }));
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    setVehicleForm(prev => ({ ...prev, imageUrl: '' }));
    setImageError(null);
    setImageSource('file');
  };

  const resetVehicleForm = () => {
    setVehicleForm({
      name: '', brand: '', model: '', year: new Date().getFullYear(),
      category: 'SUV', transmission: 'Automatique', fuelType: 'Essence',
      seats: 5, dailyRate: 0, withDriverRate: 0,
      imageUrl: '', features: '', status: 'AVAILABLE', licensePlate: '',
    });
    setImagePreview(null);
    setImageError(null);
    setImageSource('file');
  };

  const openEditVehicle = (vehicle: any) => {
    setEditingVehicle(vehicle);
    setVehicleForm({
      name: vehicle.name, brand: vehicle.brand, model: vehicle.model, year: vehicle.year,
      category: vehicle.category, transmission: vehicle.transmission, fuelType: vehicle.fuelType,
      seats: vehicle.seats, dailyRate: vehicle.dailyRate, withDriverRate: vehicle.withDriverRate,
      imageUrl: vehicle.imageUrl, features: vehicle.features, status: vehicle.status, licensePlate: vehicle.licensePlate,
    });
    setImagePreview(vehicle.imageUrl || null);
    setImageSource(vehicle.imageUrl?.startsWith('data:') ? 'file' : 'url');
    setImageError(null);
    setShowVehicleModal(true);
  };

  const openAddVehicle = () => {
    setEditingVehicle(null);
    resetVehicleForm();
    setShowVehicleModal(true);
  };

  const filteredBookings = bookings.filter(b => {
    if (bookingFilter === 'all') return true;
    if (bookingFilter === 'pending') return b.status === 'PENDING';
    if (bookingFilter === 'active') return ['CONFIRMED', 'ACTIVE'].includes(b.status);
    if (bookingFilter === 'completed') return b.status === 'COMPLETED';
    if (bookingFilter === 'cancelled') return b.status === 'CANCELLED';
    return true;
  });

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-sky-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex-1">
      <AdminNav activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-black text-slate-900">Tableau de bord</h1>
                <p className="text-slate-500 mt-1">Vue d'ensemble de votre activité Group Futur</p>
              </div>
              <button className="bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2">
                <Download className="w-4 h-4" /> Exporter rapport
              </button>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <KPICard title="Revenu du mois" value={formatFCFA(stats.revenue)} change="+12%" icon={DollarSign} color="bg-sky-600" />
              <KPICard title="Réservations" value={stats.bookingsCount.toString()} change="+8%" icon={Calendar} color="bg-emerald-600" />
              <KPICard title="Locations actives" value={stats.activeRentals.toString()} icon={Truck} color="bg-amber-600" />
              <KPICard title="Véhicules dispo." value={stats.availableVehicles.toString()} icon={Car} color="bg-purple-600" />
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button onClick={openAddVehicle} className="bg-white border-2 border-dashed border-sky-200 rounded-2xl p-6 hover:border-sky-400 hover:bg-sky-50 transition flex flex-col items-center gap-3 group">
                <div className="w-14 h-14 rounded-xl bg-sky-100 group-hover:bg-sky-600 transition-colors flex items-center justify-center">
                  <Plus className="w-7 h-7 text-sky-600 group-hover:text-white transition-colors" />
                </div>
                <span className="font-semibold text-slate-900 group-hover:text-sky-600 transition">Ajouter un véhicule</span>
                <span className="text-sm text-slate-500">Nouveau dans la flotte</span>
              </button>
              <button className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-sky-200 hover:bg-sky-50 transition flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-emerald-600" />
                </div>
                <span className="font-semibold text-slate-900">Confirmer réservations</span>
                <span className="text-sm text-slate-500">En attente : {bookings.filter(b => b.status === 'PENDING').length}</span>
              </button>
              <button className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-sky-200 hover:bg-sky-50 transition flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center">
                  <Settings className="w-7 h-7 text-amber-600" />
                </div>
                <span className="font-semibold text-slate-900">Véhicules en maintenance</span>
                <span className="text-sm text-slate-500">{vehicles.filter(v => v.status === 'MAINTENANCE').length} à vérifier</span>
              </button>
            </div>

            {/* Recent Bookings */}
            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Dernières réservations</h2>
                <a href="#" className="text-sm text-sky-600 hover:text-sky-700 font-medium">Voir tout</a>
              </div>
              <div className="divide-y divide-slate-100">
                {bookings.slice(0, 5).map((booking) => (
                  <div key={booking.id} className="p-6 flex items-center justify-between hover:bg-slate-50">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden">
                        <img src={booking.vehicle?.imageUrl} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{booking.vehicle?.brand} {booking.vehicle?.model}</p>
                        <p className="text-sm text-slate-500">{booking.customerName} • {booking.bookingCode}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[booking.status]}`}>
                        {STATUS_LABELS[booking.status]}
                      </span>
                      <span className="font-bold text-sky-600">{formatFCFA(booking.totalPrice)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Vehicles Tab */}
        {activeTab === 'vehicles' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-black text-slate-900">Gestion de la flotte</h1>
                <p className="text-slate-500 mt-1">{vehicles.length} véhicule(s) dans le parc</p>
              </div>
              <button onClick={openAddVehicle} className="bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2">
                <Plus className="w-4 h-4" /> Ajouter un véhicule
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Véhicule</th>
                      <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Catégorie</th>
                      <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Immatriculation</th>
                      <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Tarif / jour</th>
                      <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Statut</th>
                      <th className="p-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {vehicles.map((vehicle) => (
                      <tr key={vehicle.id} className="hover:bg-slate-50">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img src={vehicle.imageUrl} alt="" className="w-12 h-8 rounded-lg object-cover" />
                            <div>
                              <p className="font-medium text-slate-900">{vehicle.brand} {vehicle.model}</p>
                              <p className="text-sm text-slate-500">{vehicle.year} • {vehicle.transmission}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${CATEGORY_COLORS[vehicle.category] || 'bg-slate-100 text-slate-700'}`}>
                            {vehicle.category}
                          </span>
                        </td>
                        <td className="p-4 font-mono text-sm font-medium text-slate-700">{vehicle.licensePlate}</td>
                        <td className="p-4 font-semibold text-sky-600">{formatFCFA(vehicle.dailyRate)}</td>
                        <td className="p-4">
                          <select
                            value={vehicle.status}
                            onChange={(e) => handleStatusChange(vehicle.id, e.target.value)}
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[vehicle.status] || 'bg-slate-100 text-slate-700'} bg-white border border-slate-200`}
                          >
                            <option value="AVAILABLE">Disponible</option>
                            <option value="RENTED">En location</option>
                            <option value="MAINTENANCE">Maintenance</option>
                          </select>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => openEditVehicle(vehicle)} className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition" title="Modifier">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDeleteVehicle(vehicle.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition" title="Supprimer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {vehicles.length === 0 && (
                <div className="p-12 text-center">
                  <Car className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">Aucun véhicule. Cliquez sur "Ajouter un véhicule" pour commencer.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl font-black text-slate-900">Gestion des réservations</h1>
                <p className="text-slate-500 mt-1">{bookings.length} réservation(s) au total</p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={bookingFilter}
                  onChange={(e) => setBookingFilter(e.target.value)}
                  className="px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-900 bg-white"
                >
                  <option value="all">Toutes</option>
                  <option value="pending">En attente</option>
                  <option value="active">Confirmées / En cours</option>
                  <option value="completed">Terminées</option>
                  <option value="cancelled">Annulées</option>
                </select>
                <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-medium flex items-center gap-2">
                  <Download className="w-4 h-4" /> Exporter
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Code</th>
                      <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Client</th>
                      <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Véhicule</th>
                      <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Dates</th>
                      <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Statut</th>
                      <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Total</th>
                      <th className="p-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredBookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-slate-50">
                        <td className="p-4 font-mono text-sm font-bold text-sky-600">{booking.bookingCode}</td>
                        <td className="p-4">
                          <p className="font-medium text-slate-900">{booking.customerName}</p>
                          <p className="text-sm text-slate-500">{booking.customerPhone}</p>
                        </td>
                        <td className="p-4">
                          <p className="font-medium text-slate-900">{booking.vehicle?.brand} {booking.vehicle?.model}</p>
                          <p className="text-sm text-slate-500">{booking.vehicle?.licensePlate}</p>
                        </td>
                        <td className="p-4 text-sm text-slate-600">
                          {formatDateFr(booking.startDate)} → {formatDateFr(booking.endDate)}
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[booking.status] || 'bg-slate-100 text-slate-700'}`}>
                            {STATUS_LABELS[booking.status]}
                          </span>
                        </td>
                        <td className="p-4 font-semibold text-sky-600">{formatFCFA(booking.totalPrice)}</td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleBookingAction(booking.id, 'confirm')}
                              disabled={booking.status !== 'PENDING'}
                              className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                              title="Confirmer"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleBookingAction(booking.id, 'complete')}
                              disabled={!['CONFIRMED', 'ACTIVE'].includes(booking.status)}
                              className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                              title="Terminer"
                            >
                              <Package className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleBookingAction(booking.id, 'cancel')}
                              disabled={booking.status === 'CANCELLED' || booking.status === 'COMPLETED'}
                              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                              title="Annuler"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition" title="Voir détails">
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredBookings.length === 0 && (
                <div className="p-12 text-center">
                  <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">Aucune réservation pour ce filtre.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Vehicle Modal */}
        {showVehicleModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10 rounded-t-2xl">
                <h3 className="text-xl font-bold text-slate-900">{editingVehicle ? 'Modifier le véhicule' : 'Nouveau véhicule'}</h3>
                <button onClick={() => { setShowVehicleModal(false); setEditingVehicle(null); }} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleVehicleSubmit} className="p-6 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Marque *</label>
                    <input type="text" value={vehicleForm.brand} onChange={(e) => setVehicleForm({...vehicleForm, brand: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Modèle *</label>
                    <input type="text" value={vehicleForm.model} onChange={(e) => setVehicleForm({...vehicleForm, model: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet *</label>
                    <input type="text" value={vehicleForm.name} onChange={(e) => setVehicleForm({...vehicleForm, name: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Année *</label>
                    <input type="number" value={vehicleForm.year} onChange={(e) => setVehicleForm({...vehicleForm, year: parseInt(e.target.value)})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Catégorie *</label>
                    <select value={vehicleForm.category} onChange={(e) => setVehicleForm({...vehicleForm, category: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                      <option value="SUV">SUV</option>
                      <option value="Pick-up 4x4">Pick-up 4x4</option>
                      <option value="Van VIP">Van VIP</option>
                      <option value="Citadine">Citadine</option>
                      <option value="Berline">Berline</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Transmission *</label>
                    <select value={vehicleForm.transmission} onChange={(e) => setVehicleForm({...vehicleForm, transmission: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                      <option value="Automatique">Automatique</option>
                      <option value="Manuelle">Manuelle</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Carburant *</label>
                    <select value={vehicleForm.fuelType} onChange={(e) => setVehicleForm({...vehicleForm, fuelType: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                      <option value="Essence">Essence</option>
                      <option value="Diesel">Diesel</option>
                      <option value="Hybride">Hybride</option>
                      <option value="Électrique">Électrique</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Places *</label>
                    <input type="number" value={vehicleForm.seats} onChange={(e) => setVehicleForm({...vehicleForm, seats: parseInt(e.target.value)})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Immatriculation *</label>
                    <input type="text" value={vehicleForm.licensePlate} onChange={(e) => setVehicleForm({...vehicleForm, licensePlate: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Tarif journalier (FCFA) *</label>
                    <input type="number" value={vehicleForm.dailyRate} onChange={(e) => setVehicleForm({...vehicleForm, dailyRate: parseInt(e.target.value)})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Tarif avec chauffeur (FCFA) *</label>
                    <input type="number" value={vehicleForm.withDriverRate} onChange={(e) => setVehicleForm({...vehicleForm, withDriverRate: parseInt(e.target.value)})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Image du véhicule *</label>

                    {/* Mode Toggle */}
                    <div className="flex gap-2 mb-3">
                      <button
                        type="button"
                        onClick={() => { setImageSource('file'); setImageError(null); }}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                          imageSource === 'file'
                            ? 'bg-sky-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        <Upload className="w-4 h-4 inline mr-1" /> Fichier
                      </button>
                      <button
                        type="button"
                        onClick={() => { setImageSource('url'); setImageError(null); }}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                          imageSource === 'url'
                            ? 'bg-sky-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        <Globe className="w-4 h-4 inline mr-1" /> URL
                      </button>
                    </div>

                    {/* File Upload Mode */}
                    {imageSource === 'file' && (
                      <div className="space-y-3">
                        <div
                          className={`border-2 border-dashed rounded-xl p-6 text-center transition ${
                            imagePreview && imageSource === 'file' && vehicleForm.imageUrl?.startsWith('data:')
                              ? 'border-sky-300 bg-sky-50'
                              : 'border-slate-200 hover:border-sky-300'
                          }`}
                        >
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageFileChange}
                            disabled={imageUploading}
                            className="hidden"
                            id="vehicle-image-upload"
                          />
                          {imagePreview && vehicleForm.imageUrl?.startsWith('data:') ? (
                            <div className="relative inline-block">
                              <img
                                src={imagePreview}
                                alt="Aperçu"
                                className="max-w-full max-h-48 rounded-lg border border-slate-200"
                              />
                              <button
                                type="button"
                                onClick={removeImage}
                                className="absolute -top-2 -right-2 bg-rose-600 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-rose-700 transition shadow"
                              >
                                <XIcon className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <>
                              <Upload className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                              <p className="text-slate-600 mb-1">Cliquez ou glissez une image ici</p>
                              <p className="text-xs text-slate-400">Max 800px largeur, JPEG qualité 0.8 (compression auto)</p>
                              <button
                                type="button"
                                onClick={() => document.getElementById('vehicle-image-upload')?.click()}
                                disabled={imageUploading}
                                className="mt-3 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-sm font-medium transition disabled:opacity-50"
                              >
                                {imageUploading ? (
                                  <>
                                    <Loader2 className="w-4 h-4 animate-spin inline mr-1" /> Compression...
                                  </>
                                ) : (
                                  'Choisir un fichier'
                                )}
                              </button>
                            </>
                          )}
                        </div>
                        {imageError && (
                          <p className="text-sm text-rose-600 flex items-center gap-1">
                            <AlertTriangle className="w-4 h-4" /> {imageError}
                          </p>
                        )}
                      </div>
                    )}

                    {/* URL Mode */}
                    {imageSource === 'url' && (
                      <div className="space-y-3">
                        <div className="relative">
                          <input
                            type="url"
                            value={vehicleForm.imageUrl}
                            onChange={(e) => handleImageUrlChange(e.target.value)}
                            className={`w-full p-3 border rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent ${
                              imageError ? 'border-rose-300' : 'border-slate-200'
                            }`}
                            placeholder="https://images.unsplash.com/..."
                            disabled={imageUploading}
                          />
                          {imageUploading && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                              <Loader2 className="w-5 h-5 text-sky-600 animate-spin" />
                            </div>
                          )}
                        </div>
                        {imagePreview && vehicleForm.imageUrl?.startsWith('http') && (
                          <div className="relative inline-block">
                            <img
                              src={imagePreview}
                              alt="Aperçu"
                              className="max-w-full max-h-48 rounded-lg border border-slate-200"
                            />
                            <button
                              type="button"
                              onClick={removeImage}
                              className="absolute -top-2 -right-2 bg-rose-600 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-rose-700 transition shadow"
                            >
                              <XIcon className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                        {imageError && (
                          <p className="text-sm text-rose-600 flex items-center gap-1">
                            <AlertTriangle className="w-4 h-4" /> {imageError}
                          </p>
                        )}
                        <p className="text-xs text-slate-400">L'URL doit être accessible publiquement (HTTPS recommandé)</p>
                      </div>
                    )}
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Équipements (séparés par des virgules)</label>
                    <textarea value={vehicleForm.features} onChange={(e) => setVehicleForm({...vehicleForm, features: e.target.value})} rows={3} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="Climatisation, Bluetooth, GPS, Caméra de recul..." />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Statut initial</label>
                    <select value={vehicleForm.status} onChange={(e) => setVehicleForm({...vehicleForm, status: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                      <option value="AVAILABLE">Disponible</option>
                      <option value="RENTED">En location</option>
                      <option value="MAINTENANCE">Maintenance</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-100">
                  <button type="button" onClick={() => { setShowVehicleModal(false); setEditingVehicle(null); }} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition">
                    Annuler
                  </button>
                  <button type="submit" className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-xl transition">
                    {editingVehicle ? 'Enregistrer les modifications' : 'Ajouter le véhicule'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
