import React, { useState } from 'react';

export default function Calendar() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create'); // 'create' or 'edit'
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [view, setView] = useState('day'); // day, week, month
    const [selectedDate, setSelectedDate] = useState(new Date(2024, 9, 13)); // Oct 13, 2024

    // Event form state
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        startTime: '',
        endTime: '',
        color: 'bg-gradient-to-br from-blue-600 to-blue-800'
    });

    // Available color options
    const colorOptions = [
        { value: 'bg-gradient-to-br from-blue-600 to-blue-800', label: 'Blue', textColor: 'text-blue-100' },
        { value: 'bg-gradient-to-br from-amber-700 to-amber-900', label: 'Amber', textColor: 'text-amber-100' },
        { value: 'bg-gradient-to-br from-emerald-600 to-emerald-800', label: 'Emerald', textColor: 'text-emerald-100' },
        { value: 'bg-gradient-to-br from-purple-600 to-purple-900', label: 'Purple', textColor: 'text-purple-100' },
        { value: 'bg-gradient-to-br from-yellow-600 to-yellow-800', label: 'Yellow', textColor: 'text-yellow-100' },
        { value: 'bg-gradient-to-br from-pink-600 to-pink-900', label: 'Pink', textColor: 'text-pink-100' },
    ];

    // Sample events with colors - now stateful
    const [events, setEvents] = useState([
        {
            id: 1,
            title: 'All Day Dig-A-PH-Adventure',
            description: 'PH: Target excellence, YNA**Ended',
            start: '00:00',
            end: '01:00',
            color: 'bg-gradient-to-br from-amber-700 to-amber-900',
            textColor: 'text-amber-100'
        },
        {
            id: 2,
            title: 'Productivity PowerHour',
            description: 'Where is my discount badge? comments',
            start: '03:00',
            end: '07:00',
            color: 'bg-gradient-to-br from-blue-600 to-blue-800',
            textColor: 'text-blue-100'
        },
        {
            id: 3,
            title: 'Global Water Trainings',
            description: 'Technical training for Rhode island wettability',
            start: '07:00',
            end: '08:30',
            color: 'bg-gradient-to-br from-emerald-600 to-emerald-800',
            textColor: 'text-emerald-100'
        },
        {
            id: 4,
            title: 'Quinoa Theaterics',
            description: 'Weekly hit your mama intricate',
            start: '09:00',
            end: '10:00',
            color: 'bg-gradient-to-br from-amber-700 to-amber-900',
            textColor: 'text-amber-100'
        },
        {
            id: 5,
            title: 'Virtual Wrestling',
            description: 'Great when you will art discussion',
            start: '09:00',
            end: '10:00',
            color: 'bg-gradient-to-br from-blue-600 to-blue-800',
            textColor: 'text-blue-100'
        },
        {
            id: 6,
            title: 'Marketing Strategy Meet',
            description: 'Run let use nothing' +
                ' lope',
            start: '13:00',
            end: '14:00',
            color: 'bg-gradient-to-br from-amber-700 to-amber-900',
            textColor: 'text-amber-100'
        },
        {
            id: 7,
            title: 'Monster Developer World',
            description: 'Craft let my basket mr. and girl',
            start: '15:00',
            end: '16:30',
            color: 'bg-gradient-to-br from-yellow-600 to-yellow-800',
            textColor: 'text-yellow-100'
        },
        {
            id: 8,
            title: 'Terrible Meetings Marketing',
            description: 'Amazing let art dark I enjoy intricate',
            start: '15:00',
            end: '16:00',
            color: 'bg-gradient-to-br from-emerald-600 to-emerald-800',
            textColor: 'text-emerald-100'
        },
        {
            id: 9,
            title: 'News Release Portfolio',
            description: 'So let my dark design intricate',
            start: '16:00',
            end: '17:30',
            color: 'bg-gradient-to-br from-purple-600 to-purple-900',
            textColor: 'text-purple-100'
        },
        {
            id: 10,
            title: 'Pokemon Collections',
            description: 'Make thinking let your man',
            start: '16:00',
            end: '17:30',
            color: 'bg-gradient-to-br from-blue-700 to-blue-900',
            textColor: 'text-blue-100'
        },
        {
            id: 11,
            title: 'Seasonal Codification Utilities',
            description: 'Often blogging lot your',
            start: '16:00',
            end: '17:00',
            color: 'bg-gradient-to-br from-amber-700 to-amber-900',
            textColor: 'text-amber-100'
        },
        {
            id: 12,
            title: 'Market Development System',
            description: 'Updates on PO smart diamond and watch',
            start: '17:00',
            end: '18:30',
            color: 'bg-gradient-to-br from-purple-700 to-purple-900',
            textColor: 'text-purple-100'
        },
        {
            id: 13,
            title: 'Drama Analytics Experts',
            description: 'Specializes in right exact news laws',
            start: '18:00',
            end: '19:00',
            color: 'bg-gradient-to-br from-amber-600 to-amber-800',
            textColor: 'text-amber-100'
        }
    ]);

    // Generate time slots from 00:00 to 20:00
    const timeSlots = [];
    for (let i = 0; i <= 20; i++) {
        const hour = i.toString().padStart(2, '0');
        timeSlots.push(`${hour}:00`);
    }

    // Helper to convert time string to minutes
    const timeToMinutes = (timeStr) => {
        const [hours, minutes] = timeStr.split(':').map(Number);
        return hours * 60 + minutes;
    };

    // Helper to calculate event position
    const getEventStyle = (event) => {
        const startMinutes = timeToMinutes(event.start);
        const endMinutes = timeToMinutes(event.end);
        const durationMinutes = endMinutes - startMinutes;

        const topPosition = (startMinutes / 60) * 60; // 60px per hour
        const height = (durationMinutes / 60) * 60;

        return {
            top: `${topPosition}px`,
            height: `${height}px`
        };
    };

    // Open modal for creating new event
    const openCreateModal = () => {
        setModalMode('create');
        setFormData({
            title: '',
            description: '',
            startTime: '09:00',
            endTime: '10:00',
            color: 'bg-gradient-to-br from-blue-600 to-blue-800'
        });
        setSelectedEvent(null);
        setIsModalOpen(true);
    };

    // Open modal for editing event
    const openEditModal = (eventData) => {
        setModalMode('edit');
        setSelectedEvent(eventData);
        setFormData({
            title: eventData.title,
            description: eventData.description,
            startTime: eventData.start,
            endTime: eventData.end,
            color: eventData.color
        });
        setIsModalOpen(true);
    };

    // Close modal and reset form
    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedEvent(null);
        setFormData({
            title: '',
            description: '',
            startTime: '',
            endTime: '',
            color: 'bg-gradient-to-br from-blue-600 to-blue-800'
        });
    };

    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Create new event
    const handleCreateEvent = () => {
        if (!formData.title || !formData.startTime || !formData.endTime) {
            alert('Please fill in all required fields');
            return;
        }

        const selectedColor = colorOptions.find(opt => opt.value === formData.color);
        const newEvent = {
            id: Math.max(...events.map(e => e.id), 0) + 1,
            title: formData.title,
            description: formData.description,
            start: formData.startTime,
            end: formData.endTime,
            color: formData.color,
            textColor: selectedColor.textColor
        };

        setEvents([...events, newEvent]);
        closeModal();
    };

    // Update existing event
    const handleUpdateEvent = () => {
        if (!formData.title || !formData.startTime || !formData.endTime) {
            alert('Please fill in all required fields');
            return;
        }

        const selectedColor = colorOptions.find(opt => opt.value === formData.color);
        const updatedEvents = events.map(event =>
            event.id === selectedEvent.id
                ? {
                    ...event,
                    title: formData.title,
                    description: formData.description,
                    start: formData.startTime,
                    end: formData.endTime,
                    color: formData.color,
                    textColor: selectedColor.textColor
                }
                : event
        );

        setEvents(updatedEvents);
        closeModal();
    };

    // Delete event
    const handleDeleteEvent = () => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            setEvents(events.filter(event => event.id !== selectedEvent.id));
            closeModal();
        }
    };

    // Handle save based on mode
    const handleSave = () => {
        if (modalMode === 'create') {
            handleCreateEvent();
        } else {
            handleUpdateEvent();
        }
    };

    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>Event Schedule</title>
            {/* Fonts */}
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
                rel="stylesheet"
            />
            <link
                href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                rel="stylesheet"
            />
            <style
                dangerouslySetInnerHTML={{
                    __html: `
                        /* Custom Scrollbar for dark theme */
                        ::-webkit-scrollbar {
                            width: 8px;
                            height: 8px;
                        }
                        ::-webkit-scrollbar-track {
                            background: #0A0D11; 
                        }
                        ::-webkit-scrollbar-thumb {
                            background: #1C232E;
                            border-radius: 4px;
                        }
                        ::-webkit-scrollbar-thumb:hover {
                            background: #00ff80; 
                        }

                        /* Pulsing Animation */
                        @keyframes pulse-glow {
                            0% { box-shadow: 0 0 0 0 rgba(0, 255, 128, 0.4); transform: scale(1); }
                            50% { box-shadow: 0 0 0 15px rgba(0, 255, 128, 0); transform: scale(1.02); }
                            100% { box-shadow: 0 0 0 0 rgba(0, 255, 128, 0); transform: scale(1); }
                        }

                        .animate-pulse-glow {
                            animation: pulse-glow 2s infinite;
                        }

                        /* Glassmorphism utility */
                        .glass-panel {
                            background: rgba(18, 23, 30, 0.6);
                            backdrop-filter: blur(12px);
                            -webkit-backdrop-filter: blur(12px);
                            border: 1px solid rgba(255, 255, 255, 0.08);
                        }

                        .glass-modal {
                            background: rgba(10, 13, 17, 0.85);
                            backdrop-filter: blur(16px);
                            -webkit-backdrop-filter: blur(16px);
                            border: 1px solid rgba(0, 255, 128, 0.2);
                        }

                        .glow-dot {
                            box-shadow: 0 0 8px #00ff80;
                        }
                    `
                }}
            />
            <div className="bg-[#000000] font-['Inter'] text-white overflow-hidden h-screen flex flex-col">
                {/* Header */}
                <header className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-[#0a0a0a]">
                    <div className="flex items-center gap-6">
                        <h1 className="text-3xl font-bold tracking-tight text-white">
                            Event Schedule
                        </h1>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setView('day')}
                                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${view === 'day'
                                    ? 'bg-blue-600 text-white'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                Day
                            </button>
                            <button
                                onClick={() => setView('week')}
                                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${view === 'week'
                                    ? 'bg-blue-600 text-white'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                Week
                            </button>
                            <button
                                onClick={() => setView('month')}
                                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${view === 'month'
                                    ? 'bg-blue-600 text-white'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                Month
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-white/5 rounded-lg px-4 py-2">
                            <button className="text-white/60 hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-lg">chevron_left</span>
                            </button>
                            <span className="text-sm font-medium text-white/80">
                                Sun Oct 13 2024
                            </span>
                            <button className="text-white/60 hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-lg">chevron_right</span>
                            </button>
                        </div>
                        <button
                            onClick={openCreateModal}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                        >
                            <span className="material-symbols-outlined text-lg">add</span>
                            Add Event
                        </button>
                    </div>
                </header>

                {/* Calendar Grid */}
                <div className="flex-1 overflow-auto bg-[#0a0a0a]">
                    <div className="min-w-[800px]">
                        {/* Time Grid */}
                        <div className="relative">
                            {/* Time labels */}
                            <div className="absolute left-0 top-0 w-16 bg-[#0a0a0a] z-10">
                                {timeSlots.map((time, index) => (
                                    <div
                                        key={time}
                                        className="h-[60px] border-b border-white/5 flex items-start justify-end pr-3 pt-1"
                                    >
                                        <span className="text-[10px] text-white/40 font-medium">
                                            {time}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Events Container */}
                            <div className="ml-16 relative min-h-[1260px]">
                                {/* Grid lines */}
                                {timeSlots.map((time, index) => (
                                    <div
                                        key={`grid-${time}`}
                                        className="h-[60px] border-b border-white/5"
                                    />
                                ))}

                                {/* Events */}
                                <div className="absolute inset-0">
                                    {events.map((event) => (
                                        <div
                                            key={event.id}
                                            className={`absolute left-2 right-2 ${event.color} rounded-lg p-3 cursor-pointer hover:opacity-90 transition-opacity border border-black/20`}
                                            style={getEventStyle(event)}
                                            onClick={() => openEditModal(event)}
                                        >
                                            <h3 className={`text-xs font-bold ${event.textColor} mb-0.5`}>
                                                {event.title}
                                            </h3>
                                            <p className={`text-[10px] ${event.textColor} opacity-90`}>
                                                {event.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Event Modal */}
                {isModalOpen && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                        onClick={closeModal}
                    >
                        <div
                            className="glass-modal w-full max-w-md rounded-2xl p-6 shadow-2xl relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors"
                                onClick={closeModal}
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>
                            {/* Modal Content */}
                            <div className="flex flex-col gap-6">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/20 border border-blue-600/30 text-blue-400 text-xs font-bold mb-4">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
                                        {modalMode === 'create' ? 'NEW EVENT' : 'EDIT EVENT'}
                                    </div>
                                    <h2 className="text-2xl font-bold text-white mb-1">
                                        {modalMode === 'create' ? 'Create Event' : 'Edit Event'}
                                    </h2>
                                    <p className="text-white/50 text-sm">
                                        {modalMode === 'create' ? 'Add a new event to your schedule' : 'Modify event details or delete'}
                                    </p>
                                </div>
                                <div className="space-y-4">
                                    {/* Event Title Input */}
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold text-white/60 uppercase tracking-wider ml-1">
                                            Event Title *
                                        </label>
                                        <input
                                            name="title"
                                            value={formData.title}
                                            onChange={handleInputChange}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/20 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                                            placeholder="Event name"
                                            type="text"
                                        />
                                    </div>

                                    {/* Description */}
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold text-white/60 uppercase tracking-wider ml-1">
                                            Description
                                        </label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleInputChange}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/20 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all resize-none"
                                            placeholder="Event description..."
                                            rows="2"
                                        />
                                    </div>

                                    {/* Time Selection */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-bold text-white/60 uppercase tracking-wider ml-1">
                                                Start Time *
                                            </label>
                                            <input
                                                name="startTime"
                                                value={formData.startTime}
                                                onChange={handleInputChange}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                                                type="time"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-bold text-white/60 uppercase tracking-wider ml-1">
                                                End Time *
                                            </label>
                                            <input
                                                name="endTime"
                                                value={formData.endTime}
                                                onChange={handleInputChange}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all"
                                                type="time"
                                            />
                                        </div>
                                    </div>

                                    {/* Color Selection */}
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold text-white/60 uppercase tracking-wider ml-1">
                                            Color
                                        </label>
                                        <div className="grid grid-cols-6 gap-2">
                                            {colorOptions.map((option) => (
                                                <button
                                                    key={option.value}
                                                    type="button"
                                                    onClick={() => setFormData(prev => ({ ...prev, color: option.value }))}
                                                    className={`h-10 rounded-lg ${option.value} border-2 ${formData.color === option.value
                                                        ? 'border-white scale-110'
                                                        : 'border-white/20 hover:border-white/40'
                                                        } transition-all`}
                                                    title={option.label}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3 mt-2">
                                    {modalMode === 'edit' && (
                                        <button
                                            className="px-4 py-3.5 rounded-xl bg-red-600/20 border border-red-600/30 text-red-400 font-bold text-sm hover:bg-red-600/30 transition-all"
                                            onClick={handleDeleteEvent}
                                        >
                                            <span className="material-symbols-outlined text-lg">delete</span>
                                        </button>
                                    )}
                                    <button
                                        className="flex-1 py-3.5 rounded-xl border border-white/10 text-white/60 font-bold text-sm hover:bg-white/5 hover:text-white transition-all"
                                        onClick={closeModal}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        className="flex-[2] py-3.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-all"
                                        onClick={handleSave}
                                    >
                                        {modalMode === 'create' ? 'Create Event' : 'Save Changes'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}