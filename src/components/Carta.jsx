const Carta = ({ nombre, rol = "No asignado", }) => {
    const getRoleBadgeClasses = (role) => {
        switch (role?.toLowerCase()) {
            case 'diseñador':
                return 'bg-pink-500/10 text-pink-400 border-pink-500/20';
            case 'desarrollador':
                return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
            case 'tester':
                return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
            case 'gerente':
                return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
            default:
                return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
        }
    };

    const getRoleIcon = (role) => {
        switch (role?.toLowerCase()) {
            case 'diseñador':
                return (
                    <svg className="w-5 h-5 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                );
            case 'desarrollador':
                return (
                    <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                );
            case 'tester':
                return (
                    <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                );
            case 'gerente':
                return (
                    <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                );
            default:
                return (
                    <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                );
        }
    };

    return (
        <div className="relative group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl p-5 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-slate-700/80 hover:shadow-2xl hover:shadow-indigo-500/5">
            {/* Decorative top background glow */}
            <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-gradient-to-br from-indigo-500/10 to-purple-500/0 blur-2xl transition-all duration-500 group-hover:scale-150"></div>

            {/* Mock form top header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                </div>
                <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">Ficha #0{nombre.length}</span>
            </div>

            {/* Profile Form Content */}
            <div className="space-y-4">
                {/* Nombre Field */}
                <div>
                    <label className="block text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-1.5">
                        Nombre del Empleado
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                            <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            readOnly
                            value={nombre}
                            className="w-full bg-slate-950/40 border border-slate-800 text-slate-100 placeholder-slate-600 rounded-xl pl-9 pr-4 py-2.5 text-sm font-medium focus:outline-none transition-all duration-200 group-hover:border-slate-700/60"
                        />
                    </div>
                </div>

                {/* Rol / Cargo Field */}
                <div>
                    <label className="block text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-1.5">
                        Cargo / Rol Asignado
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            {getRoleIcon(rol)}
                        </div>
                        <input
                            type="text"
                            readOnly
                            value={rol}
                            className="w-full bg-slate-950/40 border border-slate-800 text-slate-100 placeholder-slate-600 rounded-xl pl-9 pr-4 py-2.5 text-sm font-medium focus:outline-none transition-all duration-200 group-hover:border-slate-700/60"
                        />
                    </div>
                </div>
            </div>

            {/* Footer Details */}
            <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                <span className="text-slate-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Estado: Activo
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${getRoleBadgeClasses(rol)}`}>
                    {rol}
                </span>
            </div>
        </div>
    );
};

export default Carta;
