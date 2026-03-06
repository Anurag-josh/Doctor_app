import React from 'react';
import { Trash2, ChevronDown } from 'lucide-react';
import StatusBadge from './StatusBadge';

export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface Appointment {
  _id: string;
  patientName: string;
  phone: string;
  email?: string;
  appointmentDate: string | Date;
  timeSlot?: string;
  serviceType?: string;
  status: AppointmentStatus;
  adminReplyText?: string;
  adminReplyImage?: string;
}

interface AppointmentTableProps {
  appointments: Appointment[];
  onStatusChange: (id: string, newStatus: AppointmentStatus) => void;
  onDelete: (id: string) => void;
}

const AppointmentTable: React.FC<AppointmentTableProps> = ({
  appointments,
  onStatusChange,
  onDelete,
}) => {
  return (
    <div className="table-container pt-0">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Contact Details</th>
            <th>Date & Time</th>
            <th>Service</th>
            <th>Status</th>
            <th>Admin Reply</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.length > 0 ? (
            appointments.map((app) => (
              <tr key={app._id}>
                <td>
                  <div className="font-bold">{app.patientName}</div>
                </td>
                <td>
                  <div className="text-sm font-medium">{app.phone}</div>
                  <div className="text-xs text-slate-400">{app.email || 'No email'}</div>
                </td>
                <td>
                  <div className="text-sm">{new Date(app.appointmentDate).toLocaleDateString()}</div>
                  <div className="text-xs text-slate-500 font-medium">{app.timeSlot || 'Not specified'}</div>
                </td>
                <td>
                  <span className="text-xs font-semibold px-2 py-1 bg-slate-100 rounded text-slate-600">
                    {app.serviceType || 'General'}
                  </span>
                </td>
                <td>
                  <StatusBadge status={app.status} />
                </td>
                <td>
                  {(app.adminReplyText || app.adminReplyImage) ? (
                    <div className="text-xs">
                      {app.adminReplyText && (
                        <div className="text-slate-700 italic mb-1">{app.adminReplyText}</div>
                      )}
                      {app.adminReplyImage && (
                        <img 
                          src={app.adminReplyImage} 
                          alt="Admin reply" 
                          className="w-20 h-20 object-cover rounded mt-1" 
                        />
                      )}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">No reply</span>
                  )}
                </td>
                <td>
                  <div className="action-buttons">
                    <div className="status-dropdown-group">
                      <select
                        value={app.status}
                        onChange={(e) => onStatusChange(app._id, e.target.value as AppointmentStatus)}
                        className="status-select-action"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                      <ChevronDown size={14} className="dropdown-chevron" />
                    </div>

                    <button
                      onClick={() => onDelete(app._id)}
                      className="delete-icon-btn"
                      title="Delete Appointment"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7} className="text-center py-12 text-slate-400">
                No appointments found matches the criteria
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentTable;
