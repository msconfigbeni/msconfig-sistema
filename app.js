// =========================================================
        // CONSTANTES Y CONFIGURACIÓN INICIAL (DATOS OFICIALES MSCONFIG)
        // =========================================================
        const STORAGE_KEY = 'msconfig_system_config_v4';
        const PRODUCTS_STORAGE_KEY = 'msconfig_system_products_v3';
        const SALES_STORAGE_KEY = 'msconfig_system_sales_v3';
        const QUOTES_STORAGE_KEY = 'msconfig_system_quotes_v3';
        const SERVICE_QUOTES_STORAGE_KEY = 'msconfig_system_service_quotes_v3';
        const USERS_STORAGE_KEY = 'msconfig_system_users_v3';
        const SESSION_STORAGE_KEY = 'msconfig_active_session_v3';
        const SECURITY_STORAGE_KEY = 'msconfig_login_security_v3';
        const SLIDES_STORAGE_KEY = 'msconfig_login_slides_v3';
        const FIREBASE_CFG_STORAGE_KEY = 'msconfig_firebase_config_v1';
        const MAX_LOGIN_ATTEMPTS = 3;
        const LOCKOUT_DURATION_MS = 10 * 60 * 1000;
        const FACEBOOK_ICON_SVG = `<svg class="w-3.5 h-3.5 text-[#1877F2] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>`;
        const INSTAGRAM_ICON_SVG = `<svg class="w-3.5 h-3.5 text-[#E4405F] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`;

        const defaultUsersDB = [
            {
                id: 'usr_superadmin',
                username: 'admin',
                password: 'Miequipo09',
                fullName: 'Superadministrador MSCONFIG',
                role: 'SUPERADMIN'
            }
        ];

        let usersDB = [];
        let loginSlideIndex = 0;
        let loginLockoutInterval = null;

        let loginSlides = [
            {
                tag: 'MSCONFIG • TRINIDAD - BENI',
                heading: 'Equipos y Servicios Tecnológicos',
                desc: 'Gestiona cotizaciones verticales, notas de venta, inventario sincronizado y respaldos en la nube con acceso protegido.',
                image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=80'
            },
            {
                tag: 'CONECTIVIDAD & PERIFÉRICOS',
                heading: 'Hubs Multipuerto, Cables USB y Periféricos Pro',
                desc: 'Soluciones de expansión USB-C, teclados mecánicos, mouse ergonómicos y accesorios originales con stock en tiempo real.',
                image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1100&q=80'
            },
            {
                tag: 'ENERGÍA & SOPORTE TÉCNICO',
                heading: 'Protección Eléctrica UPS y Servicios Especializados',
                desc: 'Respaldo energético para tus equipos críticos y soporte técnico garantizado.',
                image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1100&q=80'
            }
        ];

        function generarLogoMsConfigDataUrl() {
            const svgMarkup = `
                <svg xmlns="http://www.w3.org/2000/svg" width="640" height="220" viewBox="0 0 640 220">
                    <defs>
                        <linearGradient id="msBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#0284c7"/>
                            <stop offset="55%" stop-color="#0369a1"/>
                            <stop offset="100%" stop-color="#0c4a6e"/>
                        </linearGradient>
                    </defs>
                    <rect width="640" height="220" rx="16" fill="#ffffff"/>
                    <g transform="translate(24, 34)">
                        <rect x="0" y="0" width="152" height="152" rx="34" fill="url(#msBlueGrad)"/>
                        <rect x="26" y="42" width="16" height="16" fill="#ffffff"/>
                        <rect x="42" y="58" width="16" height="16" fill="#ffffff"/>
                        <rect x="58" y="58" width="16" height="48" fill="#ffffff"/>
                        <rect x="42" y="90" width="16" height="16" fill="#ffffff"/>
                        <rect x="74" y="74" width="24" height="14" fill="#ffffff"/>
                        <rect x="88" y="58" width="14" height="16" fill="#ffffff"/>
                        <rect x="102" y="42" width="14" height="14" fill="#ffffff"/>
                        <rect x="116" y="28" width="12" height="12" fill="#ffffff"/>
                        <rect x="116" y="56" width="12" height="12" fill="#ffffff"/>
                        <rect x="102" y="88" width="14" height="14" fill="#ffffff"/>
                        <rect x="20" y="94" width="12" height="12" fill="#ffffff"/>
                    </g>
                    <text x="196" y="122" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="84" font-weight="700" letter-spacing="-2.5">
                        <tspan fill="#0f172a">ms</tspan><tspan fill="#737373" font-weight="400">config</tspan>
                    </text>
                    <text x="200" y="160" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="25" font-weight="400" fill="#737373">
                        Equipos y Servicios Tecnológicos
                    </text>
                </svg>
            `.trim();
            return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
        }

        const DEFAULT_MSCONFIG_LOGO = generarLogoMsConfigDataUrl();

        let businessConfig = {
            name: 'MSCONFIG',
            nit: '7648278014',
            tagline: 'Equipos y Servicios Tecnológicos',
            phone: '+591 77463893',
            email: 'msconfigbeni@gmail.com',
            address: 'Zona Sitraluz, Calle #3 S/N, Trinidad - Beni',
            social1: 'fb.com/msconfigbeni',
            social2: 'msconfigbeni',
            currency: 'Bs.',
            logo: DEFAULT_MSCONFIG_LOGO,
            prefix: 'COT-',
            nextSeq: 1,
            salePrefix: 'NV-',
            saleNextSeq: 1
        };

        const sampleProducts = [
            {
                id: 'prod_1',
                detail: 'Mouse Gamer Óptico RGB 12000 DPI',
                brand: 'Logitech',
                model: 'G502 Hero',
                color: 'Negro',
                unit: 'Unidad',
                price: 380.00,
                stock: 6,
                availability: 'En Stock',
                deliveryStatus: ''
            },
            {
                id: 'prod_2',
                detail: 'Mouse Inalámbrico Ergonómico Recargable',
                brand: 'Logitech',
                model: 'MX Master 3S',
                color: 'Gris Grafito',
                unit: 'Unidad',
                price: 750.00,
                stock: 0,
                availability: 'En Stock',
                deliveryStatus: ''
            },
            {
                id: 'prod_3',
                detail: 'Mouse Ultraligero Inalámbrico Pro',
                brand: 'Razer',
                model: 'Viper V2 Pro',
                color: 'Blanco',
                unit: 'Unidad',
                price: 890.00,
                stock: 0,
                availability: 'A Pedido',
                deliveryStatus: 'NO ENTREGADO'
            },
            {
                id: 'prod_4',
                detail: 'Teclado Mecánico Inalámbrico Switch Red',
                brand: 'Keychron',
                model: 'K2 V2',
                color: 'Negro / Gris',
                unit: 'Unidad',
                price: 690.00,
                stock: 4,
                availability: 'En Stock',
                deliveryStatus: ''
            },
            {
                id: 'prod_5',
                detail: 'Mantenimiento Preventivo y Limpieza Interna PC/Laptop',
                brand: 'MSCONFIG',
                model: 'Soporte Técnico',
                color: '-',
                unit: 'Servicio',
                price: 120.00,
                stock: 99,
                availability: 'En Stock',
                deliveryStatus: ''
            }
        ];

        let productsDB = [];
        let salesHistory = [];
        let quotesHistory = [];
        let serviceQuotesHistory = [];
        let currentInventoryFilter = 'ALL';
        let quoteSearchFilter = 'ALL';
        let saleSearchFilter = 'ALL';
        let inlineAutocompleteFilter = 'ALL';
        let activeInlineInput = null;
        let activeInlineTarget = 'quote';
        let tempLogoBase64 = '';
        let historyVisible = true;
        let quotesHistoryVisible = true;
        let serviceQuotesHistoryVisible = true;
        let currentPdfPreviewOrientation = 'vertical';
        let currentPdfPreviewDocTitle = 'Documento_MSCONFIG';

        // =========================================================
        // INICIALIZACIÓN
        // =========================================================
        window.addEventListener('DOMContentLoaded', () => {
            cargarUsuariosDB();
            cargarConfiguracion();
            inicializarPortalLoginDB();
            cargarProductosDB();
            cargarHistorialCotizaciones();
            cargarHistorialCotizacionesServicios();
            cargarHistorialVentas();
            actualizarEstadoCampoEntrega();
            establecerFechaHoy();
            actualizarNumeroCotizacionUI();
            actualizarNumeroVentaUI();
            renderizarHistorialCotizaciones();
            renderizarHistorialCotizacionesServicios();
            renderizarHistorialVentas();
            renderizarUsuariosDB();
            renderizarGestorSlidesAdmin();
            inicializarConexionFirebaseNube();

            agregarFila('quote');
            agregarFila('quote');
            agregarFilaServicio();
            agregarFilaServicio();
            agregarFila('sale');

            document.addEventListener('click', (e) => {
                const qInput = document.getElementById('quickProductSearch');
                const qDrop = document.getElementById('quickSearchDropdown');
                if (qInput && qDrop && !qInput.contains(e.target) && !qDrop.contains(e.target)) {
                    qDrop.classList.add('hidden');
                }
                const srvInput = document.getElementById('serviceProductSearch');
                const srvDrop = document.getElementById('serviceSearchDropdown');
                if (srvInput && srvDrop && !srvInput.contains(e.target) && !srvDrop.contains(e.target)) {
                    srvDrop.classList.add('hidden');
                }
                const sInput = document.getElementById('saleProductSearch');
                const sDrop = document.getElementById('saleSearchDropdown');
                if (sInput && sDrop && !sInput.contains(e.target) && !sDrop.contains(e.target)) {
                    sDrop.classList.add('hidden');
                }
                const inlineBox = document.getElementById('inlineRowAutocomplete');
                if (inlineBox && !inlineBox.classList.contains('hidden')) {
                    const isDetailInput = e.target && e.target.classList && e.target.classList.contains('item-detail');
                    if (!inlineBox.contains(e.target) && !isDetailInput) {
                        cerrarInlineAutocomplete();
                    }
                }
            });

            window.addEventListener('resize', posicionarInlineAutocomplete);
            window.addEventListener('scroll', posicionarInlineAutocomplete, true);

            lucide.createIcons();
        });

        // =========================================================
        // BASE DE DATOS DE USUARIOS Y AUTENTICACIÓN PRIVADA
        // =========================================================
        function cargarUsuariosDB() {
            try {
                const saved = localStorage.getItem(USERS_STORAGE_KEY);
                if (saved) {
                    const parsed = JSON.parse(saved);
                    usersDB = Array.isArray(parsed) && parsed.length > 0 ? parsed : [...defaultUsersDB];
                } else {
                    usersDB = [...defaultUsersDB];
                }
            } catch (e) {
                usersDB = [...defaultUsersDB];
            }

            const adminIdx = usersDB.findIndex(u => String(u.username).toLowerCase() === 'admin');
            if (adminIdx === -1) {
                usersDB.unshift({ ...defaultUsersDB[0] });
            } else {
                usersDB[adminIdx].username = 'admin';
                usersDB[adminIdx].role = 'SUPERADMIN';
                if (!usersDB[adminIdx].password || String(usersDB[adminIdx].password).trim() === '') {
                    usersDB[adminIdx].password = defaultUsersDB[0].password;
                }
            }
            guardarUsuariosDB();
        }

        function guardarUsuariosDB() {
            try {
                localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(usersDB));
                sincronizarColeccionNube('usersDB', usersDB);
            } catch (e) {}
        }

        function renderizarUsuariosDB() {
            const tbody = document.getElementById('dbUsersTableBody');
            if (!tbody) return;
            tbody.innerHTML = usersDB.map(u => {
                const isAdmin = u.username.toLowerCase() === 'admin';
                return `
                    <tr class="hover:bg-slate-50">
                        <td class="py-2.5 px-3 font-bold text-slate-900">${escapeHtml(u.username)}</td>
                        <td class="py-2.5 px-3 text-slate-700">${escapeHtml(u.fullName || u.username)}</td>
                        <td class="py-2.5 px-3">
                            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${isAdmin ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-700'}">
                                ${escapeHtml(u.role || 'OPERADOR')}
                            </span>
                        </td>
                        <td class="py-2.5 px-3 text-center">
                            <div class="inline-flex items-center gap-3">
                                <button type="button" onclick="abrirModalCambioClaveOperador('${u.id}')" class="text-xs font-semibold text-blue-600 hover:underline">Cambiar Clave</button>
                                ${isAdmin
                                    ? '<span class="text-[11px] text-slate-400 font-medium">Protegido</span>'
                                    : `<button type="button" onclick="eliminarUsuarioDB('${u.id}')" class="text-xs font-semibold text-rose-600 hover:underline">Eliminar</button>`
                                }
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        function abrirModalCambioClaveOperador(userId) {
            const user = usersDB.find(u => u.id === userId);
            if (!user) return;
            document.getElementById('changePassUserId').value = user.id;
            document.getElementById('changePassUsernameLabel').textContent = `${user.role === 'SUPERADMIN' ? 'Superadmin' : 'Operador'}: ${user.fullName || user.username} (${user.username})`;
            document.getElementById('changePassNewInput').value = '';
            document.getElementById('changeUserPassModal').classList.remove('hidden');
            setTimeout(() => document.getElementById('changePassNewInput').focus(), 50);
        }

        function cerrarModalCambioClaveOperador() {
            document.getElementById('changeUserPassModal').classList.add('hidden');
        }

        function confirmarCambioClaveOperador(event) {
            event.preventDefault();
            const userId = document.getElementById('changePassUserId').value;
            const newPass = document.getElementById('changePassNewInput').value;
            const idx = usersDB.findIndex(u => u.id === userId);
            if (idx !== -1 && newPass.length >= 6) {
                usersDB[idx].password = newPass;
                guardarUsuariosDB();
                cerrarModalCambioClaveOperador();
                mostrarToast(`Contraseña actualizada para ${usersDB[idx].username}`, 'success');
            }
        }

        function eliminarUsuarioDB(id) {
            pedirConfirmacion('Eliminar Usuario', '¿Deseas eliminar este operador de la base de datos?', () => {
                usersDB = usersDB.filter(u => u.id !== id);
                guardarUsuariosDB();
                renderizarUsuariosDB();
                mostrarToast('Usuario eliminado de la base de datos', 'info');
            });
        }

        function inicializarPortalLoginDB() {
            try {
                const savedSlides = localStorage.getItem(SLIDES_STORAGE_KEY);
                if (savedSlides) {
                    const parsed = JSON.parse(savedSlides);
                    if (Array.isArray(parsed) && parsed.length > 0) loginSlides = parsed;
                }
            } catch (e) {}

            // Eliminar cualquier sesión persistente antigua en localStorage
            localStorage.removeItem(SESSION_STORAGE_KEY);

            renderizarSlideLogin();
            verificarBloqueoSeguridadLogin();

            // Usar sessionStorage para que la sesión expire automáticamente al cerrar la pestaña, ventana o navegador
            const activeUser = sessionStorage.getItem(SESSION_STORAGE_KEY);
            const overlay = document.getElementById('loginPortalOverlay');
            const headerUser = document.getElementById('headerSessionUser');

            if (activeUser && usersDB.some(u => u.username.toLowerCase() === activeUser.toLowerCase())) {
                if (overlay) overlay.classList.add('hidden');
                if (headerUser) headerUser.textContent = `Salir (${activeUser})`;
            } else {
                sessionStorage.removeItem(SESSION_STORAGE_KEY);
                if (overlay) overlay.classList.remove('hidden');
            }
        }

        function renderizarSlideLogin() {
            const slide = loginSlides[loginSlideIndex] || loginSlides[0];
            const imgEl = document.getElementById('loginSlideImg');
            const tagEl = document.getElementById('loginSlideTag');
            const headEl = document.getElementById('loginSlideHeading');
            const descEl = document.getElementById('loginSlideDesc');
            const dotsEl = document.getElementById('loginSlideDots');
            const logoEl = document.getElementById('loginBrandLogo');

            if (imgEl) imgEl.src = slide.image;
            if (tagEl) tagEl.textContent = slide.tag;
            if (headEl) headEl.textContent = slide.heading;
            if (descEl) descEl.textContent = slide.desc;
            if (logoEl) logoEl.src = businessConfig.logo || DEFAULT_MSCONFIG_LOGO;

            if (dotsEl) {
                dotsEl.innerHTML = loginSlides.map((_, idx) => `
                    <button type="button" onclick="loginSlideIndex=${idx};renderizarSlideLogin();"
                        class="h-2 rounded-full transition-all ${idx === loginSlideIndex ? 'w-6 bg-sky-400' : 'w-2 bg-white/40 hover:bg-white/70'}"></button>
                `).join('');
            }
        }

        function moverSlideLogin(dir) {
            loginSlideIndex = (loginSlideIndex + dir + loginSlides.length) % loginSlides.length;
            renderizarSlideLogin();
        }

        function renderizarGestorSlidesAdmin() {
            const container = document.getElementById('adminSlidesManagerGrid');
            if (!container) return;

            container.innerHTML = loginSlides.map((slide, idx) => `
                <div class="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50 flex flex-col justify-between">
                    <div>
                        <div class="relative h-32 bg-slate-900 overflow-hidden">
                            <img src="${slide.image}" alt="Slide ${idx + 1}" class="w-full h-full object-cover opacity-80">
                            <span class="absolute top-2 left-2 bg-slate-950/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">Slide #${idx + 1}</span>
                        </div>
                        <div class="p-3.5 space-y-2">
                            <div>
                                <label class="block text-[10px] font-bold uppercase text-slate-500 mb-0.5">Etiqueta</label>
                                <input type="text" value="${escapeHtml(slide.tag)}" onchange="actualizarTextoSlideAdmin(${idx}, 'tag', this.value)" class="w-full px-2.5 py-1 text-xs font-semibold bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500">
                            </div>
                            <div>
                                <label class="block text-[10px] font-bold uppercase text-slate-500 mb-0.5">Título</label>
                                <input type="text" value="${escapeHtml(slide.heading)}" onchange="actualizarTextoSlideAdmin(${idx}, 'heading', this.value)" class="w-full px-2.5 py-1 text-xs font-bold bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500">
                            </div>
                            <div>
                                <label class="block text-[10px] font-bold uppercase text-slate-500 mb-0.5">Descripción</label>
                                <textarea rows="2" onchange="actualizarTextoSlideAdmin(${idx}, 'desc', this.value)" class="w-full px-2.5 py-1 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500">${escapeHtml(slide.desc)}</textarea>
                            </div>
                        </div>
                    </div>
                    <div class="px-3.5 pb-3.5">
                        <label class="cursor-pointer w-full inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-blue-600 text-white py-2 rounded-xl text-xs font-bold transition">
                            <i data-lucide="image-plus" class="w-3.5 h-3.5"></i>
                            <span>Cambiar Imagen Slide #${idx + 1}</span>
                            <input type="file" accept="image/*" class="hidden" onchange="cambiarImagenSlideAdmin(event, ${idx})">
                        </label>
                    </div>
                </div>
            `).join('');

            lucide.createIcons();
        }

        function actualizarTextoSlideAdmin(idx, field, value) {
            if (!loginSlides[idx]) return;
            loginSlides[idx][field] = value.trim();
            try {
                localStorage.setItem(SLIDES_STORAGE_KEY, JSON.stringify(loginSlides));
            } catch (e) {}
            renderizarSlideLogin();
            mostrarToast(`Texto del Slide #${idx + 1} actualizado`, 'success');
        }

        function cambiarImagenSlideAdmin(event, idx) {
            const file = event.target.files && event.target.files[0];
            if (!file || !loginSlides[idx]) return;
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = new Image();
                img.onload = function() {
                    const canvas = document.createElement('canvas');
                    const maxW = 1100;
                    const scale = img.width > maxW ? maxW / img.width : 1;
                    canvas.width = Math.round(img.width * scale);
                    canvas.height = Math.round(img.height * scale);
                    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                    loginSlides[idx].image = canvas.toDataURL('image/jpeg', 0.82);
                    try {
                        localStorage.setItem(SLIDES_STORAGE_KEY, JSON.stringify(loginSlides));
                    } catch (err) {}
                    renderizarSlideLogin();
                    renderizarGestorSlidesAdmin();
                    mostrarToast(`Imagen del Slide #${idx + 1} actualizada`, 'success');
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }

        function toggleVisibilidadClave(inputId) {
            const inp = document.getElementById(inputId);
            if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
        }

        function obtenerSeguridadLogin() {
            try {
                return JSON.parse(localStorage.getItem(SECURITY_STORAGE_KEY)) || { attempts: 0, lockedUntil: 0 };
            } catch (e) {
                return { attempts: 0, lockedUntil: 0 };
            }
        }

        function guardarSeguridadLogin(data) {
            localStorage.setItem(SECURITY_STORAGE_KEY, JSON.stringify(data));
        }

        function verificarBloqueoSeguridadLogin() {
            const sec = obtenerSeguridadLogin();
            const now = Date.now();
            const alertBox = document.getElementById('loginLockoutAlert');
            const submitBtn = document.getElementById('loginSubmitBtn');
            const countdownEl = document.getElementById('loginLockoutCountdown');

            if (loginLockoutInterval) clearInterval(loginLockoutInterval);

            if (sec.lockedUntil && sec.lockedUntil > now) {
                if (alertBox) alertBox.classList.remove('hidden');
                if (submitBtn) submitBtn.disabled = true;

                const tick = () => {
                    const restante = sec.lockedUntil - Date.now();
                    if (restante <= 0) {
                        clearInterval(loginLockoutInterval);
                        guardarSeguridadLogin({ attempts: 0, lockedUntil: 0 });
                        if (alertBox) alertBox.classList.add('hidden');
                        if (submitBtn) submitBtn.disabled = false;
                        return;
                    }
                    const mins = Math.floor(restante / 60000);
                    const secs = Math.floor((restante % 60000) / 1000);
                    if (countdownEl) {
                        countdownEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
                    }
                };
                tick();
                loginLockoutInterval = setInterval(tick, 1000);
                return true;
            } else {
                if (sec.lockedUntil) guardarSeguridadLogin({ attempts: 0, lockedUntil: 0 });
                if (alertBox) alertBox.classList.add('hidden');
                if (submitBtn) submitBtn.disabled = false;
                return false;
            }
        }

        function procesarLoginDB(event) {
            event.preventDefault();
            if (verificarBloqueoSeguridadLogin()) return;

            const usernameInput = (document.getElementById('loginUsername').value || '').trim();
            const passwordInput = document.getElementById('loginPassword').value || '';
            const errBox = document.getElementById('loginErrorMsg');

            const matchedUser = usersDB.find(
                u => u.username.toLowerCase() === usernameInput.toLowerCase() && u.password === passwordInput
            );

            if (matchedUser) {
                guardarSeguridadLogin({ attempts: 0, lockedUntil: 0 });
                localStorage.removeItem(SESSION_STORAGE_KEY);
                sessionStorage.setItem(SESSION_STORAGE_KEY, matchedUser.username);
                if (errBox) errBox.classList.add('hidden');
                document.getElementById('loginPortalOverlay').classList.add('hidden');
                const headerUser = document.getElementById('headerSessionUser');
                if (headerUser) headerUser.textContent = `Salir (${matchedUser.username})`;
                document.getElementById('loginPassword').value = '';
                mostrarToast(`Bienvenido, ${matchedUser.fullName || matchedUser.username}`, 'success');
                return;
            }

            const sec = obtenerSeguridadLogin();
            sec.attempts = (sec.attempts || 0) + 1;

            if (sec.attempts >= MAX_LOGIN_ATTEMPTS) {
                sec.lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
                guardarSeguridadLogin(sec);
                if (errBox) errBox.classList.add('hidden');
                verificarBloqueoSeguridadLogin();
            } else {
                guardarSeguridadLogin(sec);
                const restantes = MAX_LOGIN_ATTEMPTS - sec.attempts;
                if (errBox) {
                    errBox.textContent = `Usuario o contraseña incorrectos. Te quedan ${restantes} ${restantes === 1 ? 'intento' : 'intentos'} antes del bloqueo de 10 minutos.`;
                    errBox.classList.remove('hidden');
                }
            }
        }

        function procesarRegistroDB(event) {
            event.preventDefault();
            const fullName = document.getElementById('signupFullName').value.trim();
            const username = document.getElementById('signupUsername').value.trim();
            const password = document.getElementById('signupPassword').value;

            if (usersDB.some(u => u.username.toLowerCase() === username.toLowerCase())) {
                mostrarToast('Ese usuario ya existe en la base de datos', 'error');
                return;
            }

            usersDB.push({
                id: 'usr_' + Date.now(),
                username,
                password,
                fullName,
                role: 'OPERADOR'
            });
            guardarUsuariosDB();
            renderizarUsuariosDB();
            document.getElementById('signupFullName').value = '';
            document.getElementById('signupUsername').value = '';
            document.getElementById('signupPassword').value = '';
            mostrarToast(`Operador "${username}" registrado en la base de datos`, 'success');
        }

        function cerrarSesionDB() {
            localStorage.removeItem(SESSION_STORAGE_KEY);
            sessionStorage.removeItem(SESSION_STORAGE_KEY);
            document.getElementById('loginPortalOverlay').classList.remove('hidden');
            const errBox = document.getElementById('loginErrorMsg');
            if (errBox) errBox.classList.add('hidden');
            renderizarSlideLogin();
            verificarBloqueoSeguridadLogin();
            mostrarToast('Sesión bloqueada correctamente', 'info');
        }

        // =========================================================
        // NAVEGACIÓN Y MODALES
        // =========================================================
        function pedirConfirmacion(titulo, mensaje, onConfirm) {
            const modal = document.getElementById('customConfirmModal');
            document.getElementById('confirmModalTitle').textContent = titulo;
            document.getElementById('confirmModalMessage').textContent = mensaje;

            document.getElementById('confirmModalCancelBtn').onclick = () => modal.classList.add('hidden');
            document.getElementById('confirmModalAcceptBtn').onclick = () => {
                modal.classList.add('hidden');
                onConfirm();
            };

            modal.classList.remove('hidden');
            lucide.createIcons();
        }

        function cambiarPestana(tab) {
            cerrarInlineAutocomplete();
            const views = {
                quote: document.getElementById('viewQuote'),
                serviceQuote: document.getElementById('viewServiceQuote'),
                sale: document.getElementById('viewSale'),
                reports: document.getElementById('viewReports'),
                inventory: document.getElementById('viewInventory'),
                business: document.getElementById('viewBusiness'),
                files: document.getElementById('viewFiles'),
                cloud: document.getElementById('viewCloud')
            };
            const buttons = {
                quote: document.getElementById('tabBtnQuote'),
                serviceQuote: document.getElementById('tabBtnServiceQuote'),
                sale: document.getElementById('tabBtnSale'),
                reports: document.getElementById('tabBtnReports'),
                inventory: document.getElementById('tabBtnInventory'),
                business: document.getElementById('tabBtnBusiness'),
                files: document.getElementById('tabBtnFiles'),
                cloud: document.getElementById('tabBtnCloud')
            };

            const activeClasses = {
                quote: 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-blue-600 text-white shadow-sm',
                serviceQuote: 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-indigo-600 text-white shadow-sm',
                sale: 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-emerald-600 text-white shadow-sm',
                reports: 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition bg-teal-600 text-white shadow-sm',
                inventory: 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-sky-600 text-white shadow-sm',
                business: 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-blue-600 text-white shadow-sm',
                files: 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition bg-amber-500 text-slate-950 shadow-sm',
                cloud: 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition bg-sky-500 text-slate-950 shadow-sm'
            };

            Object.keys(views).forEach(key => {
                const isFiles = key === 'files';
                const isCloud = key === 'cloud';
                const isReports = key === 'reports';
                const inactiveClass = isFiles
                    ? 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition text-amber-300 hover:text-white'
                    : isCloud
                        ? 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition text-sky-300 hover:text-white'
                        : isReports
                            ? 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition text-emerald-300 hover:text-white'
                            : 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition text-slate-300 hover:text-white';

                if (key === tab) {
                    views[key].classList.remove('hidden');
                    buttons[key].className = activeClasses[key];
                } else {
                    views[key].classList.add('hidden');
                    buttons[key].className = inactiveClass;
                }
            });

            if (tab === 'inventory') {
                renderizarInventario();
            } else if (tab === 'sale') {
                validarDisponibilidadDocumento('sale');
                renderizarHistorialVentas();
            } else if (tab === 'reports') {
                renderizarReporteCaja();
            } else if (tab === 'quote') {
                validarDisponibilidadDocumento('quote');
                renderizarHistorialCotizaciones();
            } else if (tab === 'serviceQuote') {
                renderizarHistorialCotizacionesServicios();
            } else if (tab === 'business') {
                cargarFormularioNegocio();
                renderizarUsuariosDB();
                renderizarGestorSlidesAdmin();
            } else if (tab === 'cloud') {
                cargarFormularioFirebaseUI();
            }

            lucide.createIcons();
        }

        // =========================================================
        // MÓDULO DE REPORTE DE CAJA Y ARQUEO DETALLADO DE VENTAS
        // =========================================================
        let reportPeriodMode = 'ALL';
        let lastCashExpectedAmount = 0;
        let currentKpiDetailMode = 'MONEY';

        function seleccionarDetalleKPICaja(mode) {
            currentKpiDetailMode = mode;

            const cardMoney = document.getElementById('kpiCardMoney');
            const cardSales = document.getElementById('kpiCardSales');
            const cardUnits = document.getElementById('kpiCardUnits');

            if (cardMoney) {
                cardMoney.className = mode === 'MONEY'
                    ? 'text-left bg-white p-5 rounded-2xl border-2 border-emerald-500 shadow-md transition hover:shadow-lg focus:outline-none'
                    : 'text-left bg-white p-5 rounded-2xl border border-slate-200 shadow-sm transition hover:border-emerald-400 hover:shadow-md focus:outline-none';
            }
            if (cardSales) {
                cardSales.className = mode === 'SALES'
                    ? 'text-left bg-white p-5 rounded-2xl border-2 border-blue-500 shadow-md transition hover:shadow-lg focus:outline-none'
                    : 'text-left bg-white p-5 rounded-2xl border border-slate-200 shadow-sm transition hover:border-blue-400 hover:shadow-md focus:outline-none';
            }
            if (cardUnits) {
                cardUnits.className = mode === 'UNITS'
                    ? 'text-left bg-white p-5 rounded-2xl border-2 border-amber-500 shadow-md transition hover:shadow-lg focus:outline-none'
                    : 'text-left bg-white p-5 rounded-2xl border border-slate-200 shadow-sm transition hover:border-amber-400 hover:shadow-md focus:outline-none';
            }

            renderizarReporteCaja();
        }

        function setPeriodoReporteCaja(period) {
            reportPeriodMode = period;
            document.querySelectorAll('.rep-period-btn').forEach(btn => {
                btn.className = btn.dataset.rperiod === period
                    ? 'rep-period-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white transition'
                    : 'rep-period-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition';
            });

            const today = new Date();
            const toLocalISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            const fromEl = document.getElementById('reportDateFrom');
            const toEl = document.getElementById('reportDateTo');

            if (period === 'ALL') {
                if (fromEl) fromEl.value = '';
                if (toEl) toEl.value = '';
            } else if (period === 'TODAY') {
                const s = toLocalISO(today);
                if (fromEl) fromEl.value = s;
                if (toEl) toEl.value = s;
            } else if (period === 'WEEK') {
                const past = new Date(today);
                past.setDate(today.getDate() - 6);
                if (fromEl) fromEl.value = toLocalISO(past);
                if (toEl) toEl.value = toLocalISO(today);
            } else if (period === 'MONTH') {
                const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
                if (fromEl) fromEl.value = toLocalISO(firstDay);
                if (toEl) toEl.value = toLocalISO(today);
            }

            renderizarReporteCaja();
        }

        function onCambioFechaManualReporte() {
            reportPeriodMode = 'CUSTOM';
            document.querySelectorAll('.rep-period-btn').forEach(btn => {
                btn.className = 'rep-period-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition';
            });
            renderizarReporteCaja();
        }

        function obtenerVentasFiltradasParaReporte() {
            const fromDate = document.getElementById('reportDateFrom')?.value || '';
            const toDate = document.getElementById('reportDateTo')?.value || '';
            const payFilter = document.getElementById('reportPaymentFilter')?.value || 'ALL';

            return salesHistory.filter(s => {
                if (fromDate && s.date && s.date < fromDate) return false;
                if (toDate && s.date && s.date > toDate) return false;
                if (payFilter !== 'ALL' && (s.paymentMethod || 'Efectivo') !== payFilter) return false;
                return true;
            });
        }

        function renderizarReporteCaja() {
            const filteredAll = obtenerVentasFiltradasParaReporte();
            const activeSales = filteredAll.filter(s => s.status !== 'ANULADA');
            const cancelledSales = filteredAll.filter(s => s.status === 'ANULADA');

            let totalNetMoney = 0;
            let totalGrossSubtotal = 0;
            let totalDiscounts = 0;
            let totalUnitsSold = 0;

            const paymentGroups = {
                'Efectivo': { count: 0, total: 0, badge: 'bg-emerald-100 text-emerald-800', icon: 'banknote', hint: 'Dinero físico en gaveta / caja' },
                'QR': { count: 0, total: 0, badge: 'bg-sky-100 text-sky-800', icon: 'qr-code', hint: 'Pagos recibidos por código QR' },
                'Transferencia Bancaria': { count: 0, total: 0, badge: 'bg-cyan-100 text-cyan-800', icon: 'landmark', hint: 'Depósitos y transferencias a cuenta' },
                'Tarjeta': { count: 0, total: 0, badge: 'bg-indigo-100 text-indigo-800', icon: 'credit-card', hint: 'Comprobantes POS / Débito-Crédito' },
                'Crédito': { count: 0, total: 0, badge: 'bg-amber-100 text-amber-800', icon: 'clock', hint: 'Cuentas por cobrar a clientes' }
            };

            const productMap = new Map();
            const soldUnitsRows = [];

            activeSales.forEach(s => {
                const net = parseFloat(s.total) || 0;
                const sub = parseFloat(s.subtotal) || net;
                const disc = parseFloat(s.discount) || 0;
                let method = s.paymentMethod || 'Efectivo';
                if (method === 'QR / Transferencia') method = 'QR';

                totalNetMoney += net;
                totalGrossSubtotal += sub;
                totalDiscounts += disc;

                if (!paymentGroups[method]) {
                    paymentGroups[method] = { count: 0, total: 0, badge: 'bg-slate-100 text-slate-800', icon: 'wallet', hint: 'Otros ingresos' };
                }
                paymentGroups[method].count += 1;
                paymentGroups[method].total += net;

                (s.items || []).forEach(it => {
                    const qty = parseFloat(it.qty) || 0;
                    const unitPrice = parseFloat(it.price) || 0;
                    const lineTotal = parseFloat(it.total) || (qty * unitPrice);
                    totalUnitsSold += qty;

                    soldUnitsRows.push({
                        saleNumber: s.number,
                        date: s.date || '-',
                        clientName: s.clientName || 'Cliente General',
                        clientNit: s.clientNit || 'S/N',
                        paymentMethod: method,
                        detail: it.detail || 'Producto',
                        brand: it.brand || '',
                        model: it.model || '',
                        unit: it.unit || 'Unidad',
                        qty,
                        unitPrice,
                        lineTotal
                    });

                    const key = `${(it.detail || '').toLowerCase()}|${(it.brand || '').toLowerCase()}|${(it.model || '').toLowerCase()}`;
                    if (!productMap.has(key)) {
                        productMap.set(key, {
                            detail: it.detail || 'Producto',
                            brand: it.brand || '-',
                            model: it.model || '-',
                            ops: 0,
                            qty: 0,
                            revenue: 0
                        });
                    }
                    const entry = productMap.get(key);
                    entry.ops += 1;
                    entry.qty += qty;
                    entry.revenue += lineTotal;
                });
            });

            lastCashExpectedAmount = paymentGroups['Efectivo'] ? paymentGroups['Efectivo'].total : 0;

            // Actualizar KPIs principales
            const elMoney = document.getElementById('repTotalMoney');
            const elCount = document.getElementById('repSalesCount');
            const elCancelSub = document.getElementById('repSalesCancelledSub');
            const elUnits = document.getElementById('repUnitsSold');
            const elAvgSub = document.getElementById('repAvgTicketSub');
            const elDisc = document.getElementById('repTotalDiscounts');
            const elGrossSub = document.getElementById('repGrossSubtotalSub');

            if (elMoney) elMoney.textContent = formatearMoneda(totalNetMoney, true);
            if (elCount) elCount.textContent = String(activeSales.length);
            if (elCancelSub) elCancelSub.textContent = `${activeSales.length} confirmada(s) • ${cancelledSales.length} anulada(s)`;
            if (elUnits) elUnits.textContent = String(totalUnitsSold);
            const avgTicket = activeSales.length > 0 ? (totalNetMoney / activeSales.length) : 0;
            if (elAvgSub) elAvgSub.textContent = `${totalUnitsSold} unid. • Ticket prom: ${formatearMoneda(avgTicket, true)}`;
            if (elDisc) elDisc.textContent = formatearMoneda(totalDiscounts, true);
            if (elGrossSub) elGrossSub.textContent = `Subtotal bruto: ${formatearMoneda(totalGrossSubtotal, true)}`;

            // Renderizar tabla dinámica de la tarjeta KPI seleccionada (MONEY / SALES / UNITS)
            renderizarTablaDetalleKPICaja(activeSales, soldUnitsRows, totalNetMoney, totalUnitsSold);

            // Encabezado de impresión
            const printBiz = document.getElementById('printReportBusinessName');
            const printPer = document.getElementById('printReportPeriodLabel');
            const printGen = document.getElementById('printReportGeneratedAt');
            const fromDate = document.getElementById('reportDateFrom')?.value || '';
            const toDate = document.getElementById('reportDateTo')?.value || '';
            if (printBiz) printBiz.textContent = businessConfig.name || 'MSCONFIG';
            if (printPer) {
                printPer.textContent = (fromDate || toDate)
                    ? `Periodo: ${fromDate || 'Inicio'} al ${toDate || 'Hoy'}`
                    : 'Periodo: Todo el Historial';
            }
            if (printGen) printGen.textContent = `Generado: ${new Date().toLocaleString('es-BO')}`;

            // Renderizar tarjetas por Método de Pago
            const payGrid = document.getElementById('repPaymentBreakdownGrid');
            if (payGrid) {
                payGrid.innerHTML = Object.entries(paymentGroups).map(([methodName, info]) => {
                    const pct = totalNetMoney > 0 ? Math.round((info.total / totalNetMoney) * 100) : 0;
                    const isCash = methodName === 'Efectivo';
                    return `
                        <div class="p-4 rounded-xl border ${isCash ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-slate-50/60'} space-y-1.5">
                            <div class="flex items-center justify-between gap-2">
                                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${info.badge}">${escapeHtml(methodName)}</span>
                                <span class="text-xs font-bold text-slate-500">${info.count} venta(s) • ${pct}%</span>
                            </div>
                            <p class="text-xl font-black ${isCash ? 'text-emerald-700' : 'text-slate-900'}">${formatearMoneda(info.total, true)}</p>
                            <p class="text-[11px] text-slate-500">${escapeHtml(info.hint)}</p>
                        </div>
                    `;
                }).join('');
            }

            calcularDiferenciaCajaFisica();

            // Renderizar Consolidado por Producto Vendido
            const prodBody = document.getElementById('repProductsSummaryBody');
            const prodBadge = document.getElementById('repDistinctProductsBadge');
            const sortedProds = Array.from(productMap.values()).sort((a, b) => b.revenue - a.revenue);
            if (prodBadge) prodBadge.textContent = `${sortedProds.length} producto(s)`;

            if (prodBody) {
                if (sortedProds.length === 0) {
                    prodBody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-slate-400">No hay productos vendidos en el rango de fechas seleccionado.</td></tr>`;
                } else {
                    prodBody.innerHTML = sortedProds.map(p => `
                        <tr class="hover:bg-slate-50">
                            <td class="py-2.5 px-3 font-semibold text-slate-900">${escapeHtml(p.detail)}</td>
                            <td class="py-2.5 px-3 text-slate-600">${escapeHtml(p.brand)} ${p.model !== '-' ? '• ' + escapeHtml(p.model) : ''}</td>
                            <td class="py-2.5 px-3 text-center text-slate-600">${p.ops}</td>
                            <td class="py-2.5 px-3 text-right font-bold text-slate-800">${p.qty}</td>
                            <td class="py-2.5 px-3 text-right font-extrabold text-emerald-700">${formatearMoneda(p.revenue, true)}</td>
                        </tr>
                    `).join('');
                }
            }

            // Renderizar Tabla Detallada Línea por Línea
            const detBody = document.getElementById('repDetailedSalesBody');
            const detBadge = document.getElementById('repDetailedRowsBadge');
            if (detBadge) detBadge.textContent = `${filteredAll.length} registro(s)`;

            if (detBody) {
                if (filteredAll.length === 0) {
                    detBody.innerHTML = `<tr><td colspan="9" class="py-8 text-center text-slate-400">No se encontraron ventas registradas para los filtros seleccionados.</td></tr>`;
                } else {
                    detBody.innerHTML = filteredAll.map(s => {
                        const isCancelled = s.status === 'ANULADA';
                        const methodLabel = (s.paymentMethod === 'QR / Transferencia') ? 'QR' : (s.paymentMethod || 'Efectivo');
                        const itemsDetailHtml = (s.items || []).map(it => {
                            const lineTot = parseFloat(it.total) || ((parseFloat(it.qty) || 0) * (parseFloat(it.price) || 0));
                            return `<div class="leading-snug">• <strong>${it.qty}x</strong> ${escapeHtml(it.detail)} <span class="text-slate-400">(${formatearMoneda(parseFloat(it.price) || 0, false)} c/u = ${formatearMoneda(lineTot, false)})</span></div>`;
                        }).join('');

                        const statusBadge = isCancelled
                            ? `<span class="inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">ANULADA</span>`
                            : `<span class="inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">CONFIRMADA</span>`;

                        return `
                            <tr class="${isCancelled ? 'bg-rose-50/30 opacity-65' : 'hover:bg-slate-50'}">
                                <td class="py-2.5 px-3 font-extrabold text-slate-900 whitespace-nowrap">${escapeHtml(s.number)}</td>
                                <td class="py-2.5 px-3 text-xs text-slate-600 whitespace-nowrap">
                                    <span class="font-semibold block">${escapeHtml(s.date || '-')}</span>
                                    ${s.createdAt ? `<span class="text-[10px] text-slate-400">${escapeHtml(s.createdAt)}</span>` : ''}
                                </td>
                                <td class="py-2.5 px-3">
                                    <span class="font-semibold text-slate-800 block">${escapeHtml(s.clientName || 'Cliente General')}</span>
                                    <span class="text-[11px] text-slate-500">NIT: ${escapeHtml(s.clientNit || 'S/N')}</span>
                                </td>
                                <td class="py-2.5 px-3 whitespace-nowrap">
                                    <span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 text-slate-700">${escapeHtml(methodLabel)}</span>
                                </td>
                                <td class="py-2.5 px-3 text-xs text-slate-700 space-y-0.5 min-w-[220px]">${itemsDetailHtml}</td>
                                <td class="py-2.5 px-3 text-right text-slate-600 whitespace-nowrap">${formatearMoneda(parseFloat(s.subtotal) || 0, false)}</td>
                                <td class="py-2.5 px-3 text-right text-slate-600 whitespace-nowrap">${formatearMoneda(parseFloat(s.discount) || 0, false)}</td>
                                <td class="py-2.5 px-3 text-right font-extrabold ${isCancelled ? 'line-through text-rose-600' : 'text-emerald-700'} whitespace-nowrap">${formatearMoneda(parseFloat(s.total) || 0, true)}</td>
                                <td class="py-2.5 px-3 text-center">${statusBadge}</td>
                            </tr>
                        `;
                    }).join('');
                }
            }

            lucide.createIcons();
        }

        function renderizarTablaDetalleKPICaja(activeSales, soldUnitsRows, totalNetMoney, totalUnitsSold) {
            const headerBar = document.getElementById('repKpiDetailHeader');
            const titleEl = document.getElementById('repKpiDetailTitle');
            const subEl = document.getElementById('repKpiDetailSubtitle');
            const thead = document.getElementById('repKpiDetailThead');
            const tbody = document.getElementById('repKpiDetailTbody');
            const tfoot = document.getElementById('repKpiDetailTfoot');
            if (!thead || !tbody || !tfoot) return;

            document.querySelectorAll('.kpi-detail-tab').forEach(btn => {
                const isActive = btn.dataset.kpitab === currentKpiDetailMode;
                btn.className = isActive
                    ? 'kpi-detail-tab px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-sm'
                    : 'kpi-detail-tab px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/15 text-white hover:bg-white/25';
            });

            if (currentKpiDetailMode === 'MONEY') {
                if (headerBar) headerBar.className = 'bg-emerald-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2';
                if (titleEl) titleEl.textContent = 'Detalle de Total Dinero a Tener — De Qué, Cuántas Cantidades, A Quién y Monto';
                if (subEl) subEl.textContent = 'Desglose exacto del dinero que debes tener en caja/cuentas según cada venta confirmada';

                thead.innerHTML = `
                    <tr class="bg-emerald-50 text-emerald-950 text-xs uppercase tracking-wider border-b border-emerald-200">
                        <th class="py-2.5 px-3">N° Venta / Fecha</th>
                        <th class="py-2.5 px-3">De Qué (Productos / Servicios)</th>
                        <th class="py-2.5 px-3 text-center">Cantidades</th>
                        <th class="py-2.5 px-3">A Quién se Vendió</th>
                        <th class="py-2.5 px-3">Método Pago</th>
                        <th class="py-2.5 px-3 text-right">Monto de Dinero</th>
                    </tr>
                `;

                if (activeSales.length === 0) {
                    tbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-slate-400">No hay ventas confirmadas en este periodo.</td></tr>`;
                    tfoot.innerHTML = '';
                } else {
                    let sumQty = 0;
                    tbody.innerHTML = activeSales.map(s => {
                        const qtyInSale = (s.items || []).reduce((acc, i) => acc + (parseFloat(i.qty) || 0), 0);
                        sumQty += qtyInSale;
                        const descList = (s.items || []).map(i => `${i.qty}x ${i.detail}`).join(', ');
                        const methodLabel = (s.paymentMethod === 'QR / Transferencia') ? 'QR' : (s.paymentMethod || 'Efectivo');
                        return `
                            <tr class="hover:bg-emerald-50/40">
                                <td class="py-2.5 px-3 whitespace-nowrap">
                                    <span class="font-extrabold text-slate-900 block">${escapeHtml(s.number)}</span>
                                    <span class="text-[11px] text-slate-500">${escapeHtml(s.date || '-')}</span>
                                </td>
                                <td class="py-2.5 px-3 text-slate-800 font-medium">${escapeHtml(descList)}</td>
                                <td class="py-2.5 px-3 text-center font-extrabold text-slate-900">${qtyInSale}</td>
                                <td class="py-2.5 px-3">
                                    <span class="font-semibold text-slate-900 block">${escapeHtml(s.clientName || 'Cliente General')}</span>
                                    <span class="text-[11px] text-slate-500">NIT/CI: ${escapeHtml(s.clientNit || 'S/N')}</span>
                                </td>
                                <td class="py-2.5 px-3 whitespace-nowrap">
                                    <span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 text-slate-700">${escapeHtml(methodLabel)}</span>
                                </td>
                                <td class="py-2.5 px-3 text-right font-black text-emerald-700 whitespace-nowrap">${formatearMoneda(parseFloat(s.total) || 0, true)}</td>
                            </tr>
                        `;
                    }).join('');

                    tfoot.innerHTML = `
                        <tr class="bg-emerald-50/80 border-t-2 border-emerald-300 font-extrabold text-slate-900">
                            <td colspan="2" class="py-2.5 px-3 text-right uppercase text-xs">Totales Consolidados:</td>
                            <td class="py-2.5 px-3 text-center">${sumQty} unid.</td>
                            <td colspan="2" class="py-2.5 px-3 text-xs text-slate-600">${activeSales.length} venta(s) confirmada(s)</td>
                            <td class="py-2.5 px-3 text-right text-base font-black text-emerald-700">${formatearMoneda(totalNetMoney, true)}</td>
                        </tr>
                    `;
                }
            } else if (currentKpiDetailMode === 'SALES') {
                if (headerBar) headerBar.className = 'bg-blue-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2';
                if (titleEl) titleEl.textContent = 'Detalle de Ventas Realizadas — Fecha, A Quién se Vendió, Cantidad y Precio Total';
                if (subEl) subEl.textContent = 'Listado completo de todas las operaciones de venta confirmadas en el periodo';

                thead.innerHTML = `
                    <tr class="bg-blue-50 text-blue-950 text-xs uppercase tracking-wider border-b border-blue-200">
                        <th class="py-2.5 px-3">N° Nota Venta</th>
                        <th class="py-2.5 px-3">Fecha de Venta</th>
                        <th class="py-2.5 px-3">A Quién se Vendió (Cliente / NIT)</th>
                        <th class="py-2.5 px-3">Detalle Vendido</th>
                        <th class="py-2.5 px-3 text-center">Cantidad Total</th>
                        <th class="py-2.5 px-3 text-right">Precio Total</th>
                    </tr>
                `;

                if (activeSales.length === 0) {
                    tbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-slate-400">No hay ventas realizadas en este periodo.</td></tr>`;
                    tfoot.innerHTML = '';
                } else {
                    tbody.innerHTML = activeSales.map(s => {
                        const qtyInSale = (s.items || []).reduce((acc, i) => acc + (parseFloat(i.qty) || 0), 0);
                        const descList = (s.items || []).map(i => `${i.qty}x ${i.detail}`).join(', ');
                        return `
                            <tr class="hover:bg-blue-50/40">
                                <td class="py-2.5 px-3 font-extrabold text-blue-700 whitespace-nowrap">${escapeHtml(s.number)}</td>
                                <td class="py-2.5 px-3 whitespace-nowrap">
                                    <span class="font-bold text-slate-800 block">${escapeHtml(s.date || '-')}</span>
                                    ${s.createdAt ? `<span class="text-[10px] text-slate-400">${escapeHtml(s.createdAt)}</span>` : ''}
                                </td>
                                <td class="py-2.5 px-3">
                                    <span class="font-bold text-slate-900 block">${escapeHtml(s.clientName || 'Cliente General')}</span>
                                    <span class="text-[11px] text-slate-500">NIT/CI: ${escapeHtml(s.clientNit || 'S/N')}</span>
                                </td>
                                <td class="py-2.5 px-3 text-slate-600 text-xs">${escapeHtml(descList)}</td>
                                <td class="py-2.5 px-3 text-center font-extrabold text-slate-900">${qtyInSale}</td>
                                <td class="py-2.5 px-3 text-right font-black text-blue-700 whitespace-nowrap">${formatearMoneda(parseFloat(s.total) || 0, true)}</td>
                            </tr>
                        `;
                    }).join('');

                    tfoot.innerHTML = `
                        <tr class="bg-blue-50/80 border-t-2 border-blue-300 font-extrabold text-slate-900">
                            <td colspan="4" class="py-2.5 px-3 text-right uppercase text-xs">Total de ${activeSales.length} Venta(s) Realizada(s):</td>
                            <td class="py-2.5 px-3 text-center">${totalUnitsSold}</td>
                            <td class="py-2.5 px-3 text-right text-base font-black text-blue-700">${formatearMoneda(totalNetMoney, true)}</td>
                        </tr>
                    `;
                }
            } else {
                if (headerBar) headerBar.className = 'bg-amber-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2';
                if (titleEl) titleEl.textContent = 'Detalle de Unidades Vendidas — Qué Unidad, A Quién, Cantidad y Precio';
                if (subEl) subEl.textContent = 'Desglose artículo por artículo indicando comprador, cantidad entregada, precio unitario y total';

                thead.innerHTML = `
                    <tr class="bg-amber-50 text-amber-950 text-xs uppercase tracking-wider border-b border-amber-200">
                        <th class="py-2.5 px-3">Fecha / Venta</th>
                        <th class="py-2.5 px-3">Qué Unidad / Producto se Vendió</th>
                        <th class="py-2.5 px-3">A Quién se Vendió</th>
                        <th class="py-2.5 px-3 text-center">Cantidad</th>
                        <th class="py-2.5 px-3 text-right">Precio Unit.</th>
                        <th class="py-2.5 px-3 text-right">Precio Total</th>
                    </tr>
                `;

                if (soldUnitsRows.length === 0) {
                    tbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-slate-400">No hay unidades vendidas en este periodo.</td></tr>`;
                    tfoot.innerHTML = '';
                } else {
                    let sumLinePrices = 0;
                    tbody.innerHTML = soldUnitsRows.map(row => {
                        sumLinePrices += row.lineTotal;
                        const extraSpec = [row.brand, row.model].filter(Boolean).join(' • ');
                        return `
                            <tr class="hover:bg-amber-50/40">
                                <td class="py-2.5 px-3 whitespace-nowrap">
                                    <span class="font-bold text-slate-800 block">${escapeHtml(row.date)}</span>
                                    <span class="text-[11px] font-semibold text-amber-700">${escapeHtml(row.saleNumber)}</span>
                                </td>
                                <td class="py-2.5 px-3">
                                    <span class="font-bold text-slate-900 block">${escapeHtml(row.detail)}</span>
                                    <span class="text-[11px] text-slate-500">${extraSpec ? escapeHtml(extraSpec) + ' • ' : ''}Unidad: ${escapeHtml(row.unit)}</span>
                                </td>
                                <td class="py-2.5 px-3">
                                    <span class="font-semibold text-slate-900 block">${escapeHtml(row.clientName)}</span>
                                    <span class="text-[11px] text-slate-500">NIT/CI: ${escapeHtml(row.clientNit)}</span>
                                </td>
                                <td class="py-2.5 px-3 text-center font-extrabold text-amber-800">${row.qty}</td>
                                <td class="py-2.5 px-3 text-right text-slate-700 whitespace-nowrap">${formatearMoneda(row.unitPrice, false)}</td>
                                <td class="py-2.5 px-3 text-right font-black text-slate-900 whitespace-nowrap">${formatearMoneda(row.lineTotal, true)}</td>
                            </tr>
                        `;
                    }).join('');

                    tfoot.innerHTML = `
                        <tr class="bg-amber-50/80 border-t-2 border-amber-300 font-extrabold text-slate-900">
                            <td colspan="3" class="py-2.5 px-3 text-right uppercase text-xs">Total Unidades Vendidas:</td>
                            <td class="py-2.5 px-3 text-center text-amber-800">${totalUnitsSold}</td>
                            <td class="py-2.5 px-3 text-right text-xs text-slate-500">Suma ítems:</td>
                            <td class="py-2.5 px-3 text-right text-base font-black text-amber-800">${formatearMoneda(sumLinePrices, true)}</td>
                        </tr>
                    `;
                }
            }
        }

        function calcularDiferenciaCajaFisica() {
            const input = document.getElementById('cashCountInput');
            const badge = document.getElementById('cashDiffBadge');
            if (!input || !badge) return;

            if (input.value === '') {
                badge.className = 'px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600';
                badge.textContent = `Efectivo esperado en caja: ${formatearMoneda(lastCashExpectedAmount, true)}`;
                return;
            }

            const counted = parseFloat(input.value) || 0;
            const diff = counted - lastCashExpectedAmount;

            if (Math.abs(diff) < 0.01) {
                badge.className = 'px-3.5 py-2 rounded-xl bg-emerald-100 border border-emerald-300 text-xs font-extrabold text-emerald-800';
                badge.textContent = `✅ CAJA CUADRADA EXACTA (${formatearMoneda(counted, true)})`;
            } else if (diff > 0) {
                badge.className = 'px-3.5 py-2 rounded-xl bg-sky-100 border border-sky-300 text-xs font-extrabold text-sky-800';
                badge.textContent = `➕ SOBRANTE EN CAJA: +${formatearMoneda(diff, true)}`;
            } else {
                badge.className = 'px-3.5 py-2 rounded-xl bg-rose-100 border border-rose-300 text-xs font-extrabold text-rose-800';
                badge.textContent = `⚠️ FALTANTE EN CAJA: ${formatearMoneda(diff, true)}`;
            }
        }

        function exportarReporteCajaCSV() {
            const filtered = obtenerVentasFiltradasParaReporte();
            const headers = ['Nro Venta', 'Fecha', 'Registro', 'Cliente', 'NIT/CI', 'Metodo Pago', 'Articulos', 'Subtotal', 'Descuento', 'Total Neto', 'Estado'];
            const rows = filtered.map(s => [
                `"${s.number}"`,
                `"${s.date}"`,
                `"${s.createdAt || ''}"`,
                `"${(s.clientName || '').replace(/"/g, '""')}"`,
                `"${s.clientNit || ''}"`,
                `"${s.paymentMethod || 'Efectivo'}"`,
                `"${(s.items || []).map(i => `${i.qty}x ${i.detail} (${i.price})`).join(' | ').replace(/"/g, '""')}"`,
                s.subtotal || 0,
                s.discount || 0,
                s.total || 0,
                `"${s.status || 'ACTIVA'}"`
            ]);
            descargarBlob('\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n'), `arqueo_caja_msconfig_${new Date().toISOString().slice(0, 10)}.csv`, 'text/csv;charset=utf-8;');
            mostrarToast('Reporte de Arqueo de Caja CSV descargado', 'success');
        }

        function imprimirReporteCaja() {
            aplicarFormatoImpresionMediaCarta('vertical');
            const originalTitle = document.title;
            document.title = `Reporte_Caja_Ventas_${new Date().toISOString().slice(0, 10)}`;
            window.print();
            document.title = originalTitle;
        }

        // =========================================================
        // BASE DE DATOS DE PRODUCTOS (CRUD + STOCK)
        // =========================================================
        function normalizarProducto(p) {
            const isOnOrder = p.availability === 'A Pedido';
            return {
                ...p,
                detail: String(p.detail || '').trim(),
                brand: String(p.brand || '').trim(),
                model: String(p.model || '').trim(),
                color: String(p.color || '').trim(),
                unit: String(p.unit || 'Unidad').trim(),
                stock: Math.max(0, parseInt(p.stock) || 0),
                price: parseFloat(p.price) || 0,
                availability: isOnOrder ? 'A Pedido' : 'En Stock',
                deliveryStatus: isOnOrder
                    ? (p.deliveryStatus === 'ENTREGADO' ? 'ENTREGADO' : 'NO ENTREGADO')
                    : ''
            };
        }

        function cargarProductosDB() {
            try {
                const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
                if (saved) {
                    const parsed = JSON.parse(saved);
                    productsDB = Array.isArray(parsed) ? parsed.map(normalizarProducto) : [...sampleProducts];
                } else {
                    productsDB = [...sampleProducts];
                    guardarProductosDB();
                }
            } catch (e) {
                productsDB = [...sampleProducts];
            }
            actualizarEstadisticasInventario();
        }

        function guardarProductosDB() {
            try {
                localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsDB));
                actualizarEstadisticasInventario();
                sincronizarColeccionNube('productsDB', productsDB);
            } catch (e) {
                mostrarToast('Error al guardar en la base de datos local', 'error');
            }
        }

        function actualizarEstadisticasInventario() {
            const total = productsDB.length;
            const totalUnits = productsDB.reduce((acc, p) => acc + (parseInt(p.stock) || 0), 0);
            const totalValue = productsDB.reduce((acc, p) => acc + ((parseInt(p.stock) || 0) * (parseFloat(p.price) || 0)), 0);
            const notDelivered = productsDB.filter(p => p.availability === 'A Pedido' && p.deliveryStatus === 'NO ENTREGADO').length;

            document.getElementById('badgeProductCount').textContent = total;
            document.getElementById('statTotalProducts').textContent = total;
            document.getElementById('statTotalStockUnits').textContent = totalUnits;
            document.getElementById('statInventoryValue').textContent = formatearMoneda(totalValue, true);
            document.getElementById('statNotDelivered').textContent = notDelivered;
        }

        function sumarStockRapido(id, cantidad) {
            const prod = productsDB.find(p => p.id === id);
            if (!prod) return;
            prod.stock = (parseInt(prod.stock) || 0) + cantidad;
            guardarProductosDB();
            renderizarInventario();
            mostrarToast(`+${cantidad} unidad(es) sumadas a "${prod.detail}" (Stock actual: ${prod.stock})`, 'success');
        }

        function abrirModalSumarStock(id) {
            const prod = productsDB.find(p => p.id === id);
            if (!prod) return;
            document.getElementById('addStockProdId').value = prod.id;
            document.getElementById('addStockProdName').textContent = `${prod.detail} — ${prod.brand} ${prod.model}`;
            document.getElementById('addStockCurrentInfo').textContent = `Stock actual: ${prod.stock} ${prod.unit}(s)`;
            document.getElementById('addStockAmount').value = 5;
            document.getElementById('addStockModal').classList.remove('hidden');
            setTimeout(() => document.getElementById('addStockAmount').focus(), 50);
        }

        function cerrarModalSumarStock() {
            document.getElementById('addStockModal').classList.add('hidden');
        }

        function confirmarSumaStock(event) {
            event.preventDefault();
            const id = document.getElementById('addStockProdId').value;
            const qty = parseInt(document.getElementById('addStockAmount').value) || 0;
            if (qty > 0) sumarStockRapido(id, qty);
            cerrarModalSumarStock();
        }

        function actualizarEstadoCampoEntrega(valorPrevio = null) {
            const avail = document.getElementById('prodAvailability').value;
            const statusSelect = document.getElementById('prodDeliveryStatus');
            const statusLabel = document.getElementById('lblDeliveryStatus');

            if (avail === 'A Pedido') {
                statusSelect.disabled = false;
                statusSelect.className = 'w-full px-3 py-2 text-sm font-bold border border-slate-300 rounded-xl bg-white text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none';
                statusLabel.className = 'block text-xs font-bold text-slate-700 mb-1';
                statusLabel.textContent = 'Estado (ENTREGADO / NO ENTREGADO) *';

                if (valorPrevio === 'ENTREGADO' || valorPrevio === 'NO ENTREGADO') {
                    statusSelect.value = valorPrevio;
                } else if (statusSelect.value !== 'ENTREGADO' && statusSelect.value !== 'NO ENTREGADO') {
                    statusSelect.value = 'NO ENTREGADO';
                }
            } else {
                statusSelect.disabled = true;
                statusSelect.value = '';
                statusSelect.className = 'w-full px-3 py-2 text-sm font-bold border border-slate-200 rounded-xl bg-slate-100 text-slate-400 cursor-not-allowed focus:outline-none';
                statusLabel.className = 'block text-xs font-bold text-slate-400 mb-1';
                statusLabel.textContent = 'Estado (Habilitado solo cuando es A Pedido)';
            }
        }

        function guardarProducto(event) {
            event.preventDefault();
            const id = document.getElementById('prodId').value;
            const availability = document.getElementById('prodAvailability').value;
            const deliveryStatus = availability === 'A Pedido'
                ? (document.getElementById('prodDeliveryStatus').value || 'NO ENTREGADO')
                : '';

            const productData = normalizarProducto({
                id: id || 'prod_' + Date.now(),
                detail: document.getElementById('prodDetail').value,
                brand: document.getElementById('prodBrand').value,
                model: document.getElementById('prodModel').value,
                color: document.getElementById('prodColor').value,
                unit: document.getElementById('prodUnit').value,
                price: document.getElementById('prodPrice').value,
                stock: document.getElementById('prodStock').value,
                availability: availability,
                deliveryStatus: deliveryStatus
            });

            if (id) {
                const idx = productsDB.findIndex(p => p.id === id);
                if (idx !== -1) productsDB[idx] = productData;
                mostrarToast('Producto actualizado en la base de datos', 'success');
            } else {
                productsDB.unshift(productData);
                mostrarToast('Producto agregado a la base de datos', 'success');
            }

            guardarProductosDB();
            cancelarEdicionProducto();
            renderizarInventario();
        }

        function editarProducto(id) {
            const prod = productsDB.find(p => p.id === id);
            if (!prod) return;

            document.getElementById('prodId').value = prod.id;
            document.getElementById('prodDetail').value = prod.detail;
            document.getElementById('prodBrand').value = prod.brand;
            document.getElementById('prodModel').value = prod.model;
            document.getElementById('prodColor').value = prod.color;
            document.getElementById('prodUnit').value = prod.unit;
            document.getElementById('prodPrice').value = prod.price;
            document.getElementById('prodStock').value = prod.stock;
            document.getElementById('prodAvailability').value = prod.availability;
            actualizarEstadoCampoEntrega(prod.deliveryStatus);

            document.getElementById('productFormTitle').textContent = 'Editando Producto';
            document.getElementById('btnSaveProduct').innerHTML = '<i data-lucide="check" class="w-4 h-4"></i><span>Actualizar Producto</span>';
            document.getElementById('btnCancelEdit').classList.remove('hidden');
            document.getElementById('productForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
            lucide.createIcons();
        }

        function cancelarEdicionProducto() {
            document.getElementById('productForm').reset();
            document.getElementById('prodId').value = '';
            document.getElementById('prodStock').value = '1';
            document.getElementById('prodAvailability').value = 'En Stock';
            actualizarEstadoCampoEntrega();
            document.getElementById('productFormTitle').textContent = 'Registrar Producto en Base de Datos';
            document.getElementById('btnSaveProduct').innerHTML = '<i data-lucide="save" class="w-4 h-4"></i><span>Guardar en Base de Datos</span>';
            document.getElementById('btnCancelEdit').classList.add('hidden');
            lucide.createIcons();
        }

        function eliminarProducto(id) {
            pedirConfirmacion(
                'Eliminar Producto',
                '¿Estás seguro de eliminar este producto de la base de datos?',
                () => {
                    productsDB = productsDB.filter(p => p.id !== id);
                    guardarProductosDB();
                    renderizarInventario();
                    mostrarToast('Producto eliminado', 'info');
                }
            );
        }

        function toggleEstadoEntrega(id) {
            const prod = productsDB.find(p => p.id === id);
            if (!prod || prod.availability !== 'A Pedido') return;
            prod.deliveryStatus = prod.deliveryStatus === 'ENTREGADO' ? 'NO ENTREGADO' : 'ENTREGADO';
            guardarProductosDB();
            renderizarInventario();
            mostrarToast(`Estado cambiado a: ${prod.deliveryStatus}`, 'success');
        }

        function setFiltroInventario(filter) {
            currentInventoryFilter = filter;
            document.querySelectorAll('.inv-filter-btn').forEach(btn => {
                btn.className = btn.dataset.filter === filter
                    ? 'inv-filter-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white transition'
                    : 'inv-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
            });
            renderizarInventario();
        }

        function renderizarInventario() {
            const tbody = document.getElementById('inventoryTableBody');
            const query = (document.getElementById('inventorySearchInput').value || '').toLowerCase().trim();

            const filtered = productsDB.filter(p => {
                if (currentInventoryFilter === 'IN_STOCK' && p.availability !== 'En Stock') return false;
                if (currentInventoryFilter === 'ON_ORDER' && p.availability !== 'A Pedido') return false;
                if (currentInventoryFilter === 'NOT_DELIVERED' && (p.availability !== 'A Pedido' || p.deliveryStatus !== 'NO ENTREGADO')) return false;
                if (currentInventoryFilter === 'DELIVERED' && (p.availability !== 'A Pedido' || p.deliveryStatus !== 'ENTREGADO')) return false;

                if (query) {
                    const text = `${p.detail} ${p.brand} ${p.model} ${p.color} ${p.unit}`.toLowerCase();
                    return text.includes(query);
                }
                return true;
            });

            if (filtered.length === 0) {
                tbody.innerHTML = `<tr><td colspan="10" class="py-8 text-center text-slate-400">No se encontraron productos con los filtros seleccionados.</td></tr>`;
                return;
            }

            tbody.innerHTML = filtered.map(p => {
                const isOnOrder = p.availability === 'A Pedido';
                const availBadge = isOnOrder
                    ? `<span class="inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">A Pedido</span>`
                    : `<span class="inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">En Stock</span>`;

                let statusBadge = '';
                if (!isOnOrder) {
                    statusBadge = `<span class="inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-400 border border-slate-200 select-none">N/A (En Stock)</span>`;
                } else if (p.deliveryStatus === 'ENTREGADO') {
                    statusBadge = `<button type="button" onclick="toggleEstadoEntrega('${p.id}')" title="Clic para alternar estado" class="inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition">ENTREGADO</button>`;
                } else {
                    statusBadge = `<button type="button" onclick="toggleEstadoEntrega('${p.id}')" title="Clic para alternar estado" class="inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-600 text-white hover:bg-rose-700 transition">NO ENTREGADO</button>`;
                }

                return `
                    <tr class="hover:bg-slate-50 transition">
                        <td class="py-2.5 px-3 font-semibold text-slate-900">${escapeHtml(p.detail)}</td>
                        <td class="py-2.5 px-3 font-medium text-slate-700">${escapeHtml(p.brand)}</td>
                        <td class="py-2.5 px-3 text-slate-600">${escapeHtml(p.model)}</td>
                        <td class="py-2.5 px-3 text-slate-600">${escapeHtml(p.color || '-')}</td>
                        <td class="py-2.5 px-3 text-center text-slate-600">${escapeHtml(p.unit)}</td>
                        <td class="py-2.5 px-3 text-center">
                            <div class="inline-flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg border border-slate-200">
                                <span class="font-extrabold min-w-[22px] ${p.stock > 0 ? 'text-slate-900' : 'text-rose-600'}">${p.stock}</span>
                                <button type="button" onclick="sumarStockRapido('${p.id}', 1)" title="Sumar +1 unidad" class="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-1.5 py-0.5 rounded">+1</button>
                                <button type="button" onclick="abrirModalSumarStock('${p.id}')" title="Sumar lote" class="bg-slate-700 hover:bg-slate-800 text-white text-[11px] font-bold px-1.5 py-0.5 rounded">+Lote</button>
                            </div>
                        </td>
                        <td class="py-2.5 px-3 text-center">${availBadge}</td>
                        <td class="py-2.5 px-3 text-center">${statusBadge}</td>
                        <td class="py-2.5 px-3 text-right font-bold text-slate-900">${formatearMoneda(p.price, true)}</td>
                        <td class="py-2.5 px-3">
                            <div class="flex items-center justify-center gap-1">
                                <button type="button" onclick="agregarProductoADocumento('${p.id}', 'quote', true)" title="Cotizar" class="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded-lg text-[11px] font-semibold">Cotizar</button>
                                <button type="button" onclick="agregarProductoADocumento('${p.id}', 'sale', true)" title="Vender" class="bg-emerald-600 hover:bg-emerald-700 text-white px-2 py-1 rounded-lg text-[11px] font-semibold">Vender</button>
                                <button type="button" onclick="editarProducto('${p.id}')" title="Editar" class="p-1 text-slate-500 hover:text-blue-600 rounded"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                                <button type="button" onclick="eliminarProducto('${p.id}')" title="Eliminar" class="p-1 text-slate-500 hover:text-red-600 rounded"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

            lucide.createIcons();
        }

        // =========================================================
        // BÚSQUEDA Y AUTOCOMPLETADO EN TIEMPO REAL
        // =========================================================
        function filtrarProductosPorQueryYEstado(query, filterMode) {
            const q = (query || '').toLowerCase().trim();
            return productsDB.filter(p => {
                if (filterMode === 'IN_STOCK' && (p.availability !== 'En Stock' || p.stock <= 0)) return false;
                if (filterMode === 'ON_ORDER' && p.availability !== 'A Pedido') return false;
                if (filterMode === 'NO_STOCK' && p.stock > 0) return false;

                if (!q) return true;
                const haystack = `${p.detail} ${p.brand} ${p.model} ${p.color} ${p.unit} ${p.availability} ${p.deliveryStatus}`.toLowerCase();
                return haystack.includes(q);
            });
        }

        function renderizarTarjetaOpcionBD(p, onClickCode, accentColor = 'blue') {
            const isOnOrder = p.availability === 'A Pedido';
            const hasStock = p.stock > 0;

            let stockPill = '';
            if (isOnOrder) {
                stockPill = `<span class="px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-800">A Pedido • ${escapeHtml(p.deliveryStatus)} (Stock: ${p.stock})</span>`;
            } else if (hasStock) {
                stockPill = `<span class="px-2 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-800">En Stock: ${p.stock} disp.</span>`;
            } else {
                stockPill = `<span class="px-2 py-0.5 rounded-full font-bold bg-rose-100 text-rose-700">SIN STOCK DISPONIBLE (0)</span>`;
            }

            return `
                <button type="button" onclick="${onClickCode}" class="w-full text-left px-4 py-2.5 hover:bg-slate-50 transition flex items-center justify-between gap-3">
                    <div class="space-y-0.5">
                        <div class="text-xs sm:text-sm font-bold text-slate-900">${escapeHtml(p.detail)}</div>
                        <div class="text-[11px] text-slate-600 flex flex-wrap gap-x-2">
                            <span>Marca: <strong>${escapeHtml(p.brand || '-')}</strong></span>
                            <span>• Modelo: <strong>${escapeHtml(p.model || '-')}</strong></span>
                            <span>• Color: <strong>${escapeHtml(p.color || '-')}</strong></span>
                            <span>• Unidad: <strong>${escapeHtml(p.unit)}</strong></span>
                        </div>
                        <div class="pt-0.5 text-[11px]">${stockPill}</div>
                    </div>
                    <div class="text-right shrink-0">
                        <span class="block text-sm font-extrabold ${accentColor === 'emerald' ? 'text-emerald-600' : 'text-blue-600'}">${formatearMoneda(p.price, true)}</span>
                        <span class="text-[10px] text-slate-400">Clic para rellenar</span>
                    </div>
                </button>
            `;
        }

        function setFiltroBuscador(target, filterMode) {
            if (target === 'quote') {
                quoteSearchFilter = filterMode;
                document.querySelectorAll('.quote-search-filter').forEach(btn => {
                    btn.className = btn.dataset.qfilter === filterMode
                        ? 'quote-search-filter px-2 py-0.5 rounded-md font-bold bg-blue-600 text-white'
                        : 'quote-search-filter px-2 py-0.5 rounded-md font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200';
                });
            } else {
                saleSearchFilter = filterMode;
                document.querySelectorAll('.sale-search-filter').forEach(btn => {
                    btn.className = btn.dataset.sfilter === filterMode
                        ? 'sale-search-filter px-2 py-0.5 rounded-md font-bold bg-emerald-600 text-white'
                        : 'sale-search-filter px-2 py-0.5 rounded-md font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200';
                });
            }
            filtrarBuscadorSuperior(target);
        }

        function filtrarBuscadorSuperior(target) {
            const isSale = target === 'sale';
            const input = document.getElementById(isSale ? 'saleProductSearch' : 'quickProductSearch');
            const dropdown = document.getElementById(isSale ? 'saleSearchDropdown' : 'quickSearchDropdown');
            const filterMode = isSale ? saleSearchFilter : quoteSearchFilter;

            const matches = filtrarProductosPorQueryYEstado(input.value, filterMode).slice(0, 15);

            if (matches.length === 0) {
                dropdown.innerHTML = `<div class="p-3.5 text-xs text-slate-500 text-center">No hay ítems en la Base de Datos que coincidan con tu búsqueda o filtro.</div>`;
            } else {
                dropdown.innerHTML = matches.map(p =>
                    renderizarTarjetaOpcionBD(p, `agregarProductoADocumento('${p.id}', '${target}', false)`, isSale ? 'emerald' : 'blue')
                ).join('');
            }
            dropdown.classList.remove('hidden');
        }

        function abrirInlineAutocomplete(inputEl, target) {
            activeInlineInput = inputEl;
            activeInlineTarget = target;
            renderizarListaInlineAutocomplete();
            posicionarInlineAutocomplete();
        }

        function setFiltroInlineAutocomplete(filterMode) {
            inlineAutocompleteFilter = filterMode;
            document.querySelectorAll('.inline-ac-filter').forEach(btn => {
                btn.className = btn.dataset.ifilter === filterMode
                    ? 'inline-ac-filter px-2 py-0.5 rounded font-bold bg-sky-600 text-white'
                    : 'inline-ac-filter px-2 py-0.5 rounded font-semibold bg-slate-700 text-slate-200 hover:bg-slate-600';
            });
            renderizarListaInlineAutocomplete();
        }

        function renderizarListaInlineAutocomplete() {
            if (!activeInlineInput) return;
            const box = document.getElementById('inlineRowAutocomplete');
            const list = document.getElementById('inlineRowAutocompleteList');
            const query = activeInlineInput.value;

            const matches = filtrarProductosPorQueryYEstado(query, inlineAutocompleteFilter).slice(0, 15);

            if (matches.length === 0) {
                list.innerHTML = `<div class="p-3.5 text-xs text-slate-500 text-center">No se encontró "<strong>${escapeHtml(query)}</strong>" en la Base de Datos (puedes escribirlo manualmente).</div>`;
            } else {
                list.innerHTML = matches.map(p =>
                    renderizarTarjetaOpcionBD(p, `seleccionarProductoEnFilaActiva('${p.id}')`, activeInlineTarget === 'sale' ? 'emerald' : 'blue')
                ).join('');
            }

            box.classList.remove('hidden');
            lucide.createIcons();
        }

        function posicionarInlineAutocomplete() {
            const box = document.getElementById('inlineRowAutocomplete');
            if (!activeInlineInput || box.classList.contains('hidden')) return;

            const rect = activeInlineInput.getBoundingClientRect();
            const spaceBelow = window.innerHeight - rect.bottom;
            const leftPos = Math.max(12, Math.min(rect.left, window.innerWidth - box.offsetWidth - 12));

            box.style.left = `${leftPos}px`;
            if (spaceBelow < 260 && rect.top > 260) {
                box.style.top = 'auto';
                box.style.bottom = `${window.innerHeight - rect.top + 6}px`;
            } else {
                box.style.bottom = 'auto';
                box.style.top = `${rect.bottom + 6}px`;
            }
        }

        function cerrarInlineAutocomplete() {
            const box = document.getElementById('inlineRowAutocomplete');
            if (box) box.classList.add('hidden');
            activeInlineInput = null;
        }

        function seleccionarProductoEnFilaActiva(productId) {
            if (!activeInlineInput) return;
            const tr = activeInlineInput.closest('tr');
            const target = activeInlineTarget;
            cerrarInlineAutocomplete();
            if (target === 'serviceQuote') {
                rellenarFilaServicioConProducto(tr, productId);
            } else {
                rellenarFilaConProducto(tr, productId, target);
            }
        }

        function rellenarFilaConProducto(tr, productId, target) {
            const prod = productsDB.find(p => p.id === productId);
            if (!prod) return;

            tr.dataset.productId = prod.id;
            tr.querySelector('.item-detail').value = prod.detail;
            tr.querySelector('.item-brand').value = prod.brand;
            tr.querySelector('.item-model').value = prod.model;
            tr.querySelector('.item-color').value = prod.color || '';
            tr.querySelector('.item-unit').value = prod.unit || 'Unidad';
            tr.querySelector('.item-qty').value = 1;
            tr.querySelector('.item-price').value = prod.price.toFixed(2);

            actualizarCeldaEstadoStockFila(tr, prod);
            calcularFila(tr.querySelector('.item-qty'), target);

            if (prod.availability === 'En Stock' && prod.stock <= 0) {
                mostrarToast(`Atención: "${prod.detail}" tiene 0 unidades en stock`, 'error');
            } else {
                mostrarToast(`Rellenado: ${prod.detail} (${prod.brand} ${prod.model})`, 'success');
            }
        }

        function actualizarCeldaEstadoStockFila(tr, prod) {
            const cell = tr.querySelector('.item-stock-status');
            if (!cell) return;

            if (!prod) {
                cell.innerHTML = `<span class="text-[11px] text-slate-400">Manual</span>`;
                return;
            }

            const qty = parseFloat(tr.querySelector('.item-qty').value) || 0;
            const isOnOrder = prod.availability === 'A Pedido';

            if (isOnOrder) {
                const stColor = prod.deliveryStatus === 'ENTREGADO' ? 'text-emerald-700' : 'text-rose-600';
                cell.innerHTML = `
                    <div class="inline-flex flex-col items-center leading-tight bg-amber-50 border border-amber-200 rounded-lg px-2 py-1">
                        <span class="text-[10px] font-bold text-amber-800">A Pedido (Stock: ${prod.stock})</span>
                        <span class="text-[10px] font-extrabold ${stColor}">${escapeHtml(prod.deliveryStatus)}</span>
                    </div>
                `;
            } else if (prod.stock <= 0) {
                cell.innerHTML = `
                    <div class="inline-flex flex-col items-center leading-tight bg-rose-50 border border-rose-300 rounded-lg px-2 py-1">
                        <span class="text-[10px] font-extrabold text-rose-700">SIN STOCK (0)</span>
                        <span class="text-[9px] font-semibold text-rose-600">No disponible</span>
                    </div>
                `;
            } else if (qty > prod.stock) {
                cell.innerHTML = `
                    <div class="inline-flex flex-col items-center leading-tight bg-amber-50 border border-amber-300 rounded-lg px-2 py-1">
                        <span class="text-[10px] font-extrabold text-amber-800">Stock: ${prod.stock}</span>
                        <span class="text-[9px] font-bold text-rose-600">Excede stock</span>
                    </div>
                `;
            } else {
                cell.innerHTML = `
                    <div class="inline-flex flex-col items-center leading-tight bg-emerald-50 border border-emerald-200 rounded-lg px-2 py-1">
                        <span class="text-[10px] font-extrabold text-emerald-700">En Stock: ${prod.stock}</span>
                        <span class="text-[9px] text-emerald-600">Disponible</span>
                    </div>
                `;
            }
        }

        function agregarProductoADocumento(productId, target, switchTab = false) {
            const prod = productsDB.find(p => p.id === productId);
            if (!prod) return;

            const isSale = target === 'sale';
            const tbodyId = isSale ? 'saleItemsTableBody' : 'itemsTableBody';
            const rows = Array.from(document.querySelectorAll(`#${tbodyId} tr`));

            const existingRow = rows.find(tr => tr.dataset.productId === prod.id);
            if (existingRow) {
                const qtyInput = existingRow.querySelector('.item-qty');
                qtyInput.value = (parseFloat(qtyInput.value) || 0) + 1;
                calcularFila(qtyInput, target);
            } else {
                let emptyRow = rows.find(tr => {
                    const d = tr.querySelector('.item-detail').value.trim();
                    const pr = parseFloat(tr.querySelector('.item-price').value) || 0;
                    return d === '' && pr === 0;
                });
                if (!emptyRow) emptyRow = agregarFila(target);
                rellenarFilaConProducto(emptyRow, prod.id, target);
            }

            if (isSale) {
                document.getElementById('saleSearchDropdown').classList.add('hidden');
                document.getElementById('saleProductSearch').value = '';
            } else {
                document.getElementById('quickSearchDropdown').classList.add('hidden');
                document.getElementById('quickProductSearch').value = '';
            }

            if (switchTab) cambiarPestana(target);
        }

        // =========================================================
        // TABLA DINÁMICA UNIFICADA
        // =========================================================
        function agregarFila(target = 'quote') {
            const isSale = target === 'sale';
            const tbody = document.getElementById(isSale ? 'saleItemsTableBody' : 'itemsTableBody');
            const tr = document.createElement('tr');
            tr.className = 'hover:bg-slate-50/80 transition';

            tr.innerHTML = `
                <td class="py-2 px-2 text-center font-bold text-slate-500 row-number">1</td>
                <td class="py-1.5 px-1.5">
                    <input type="text" placeholder="Escribe producto (ej. Mouse)..." onfocus="abrirInlineAutocomplete(this, '${target}')" oninput="onDetailInputChange(this, '${target}')" class="item-detail w-full px-2 py-1 font-medium text-slate-900 bg-transparent border border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded focus:outline-none">
                </td>
                <td class="py-1.5 px-1.5">
                    <input type="text" placeholder="Marca" class="item-brand w-full px-2 py-1 text-slate-700 bg-transparent border border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded focus:outline-none">
                </td>
                <td class="py-1.5 px-1.5">
                    <input type="text" placeholder="Modelo" class="item-model w-full px-2 py-1 text-slate-700 bg-transparent border border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded focus:outline-none">
                </td>
                <td class="py-1.5 px-1.5">
                    <input type="text" placeholder="Color" class="item-color w-full px-2 py-1 text-slate-700 bg-transparent border border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded focus:outline-none">
                </td>
                <td class="py-1.5 px-1.5">
                    <input type="text" value="Unidad" list="unidadesList" class="item-unit w-full text-center px-1.5 py-1 text-slate-700 bg-transparent border border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded focus:outline-none">
                </td>
                <td class="py-1.5 px-1.5">
                    <input type="number" value="1" min="0" step="any" oninput="calcularFila(this, '${target}')" class="item-qty w-full text-right px-1.5 py-1 font-semibold text-slate-800 bg-transparent border border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded focus:outline-none">
                </td>
                <td class="py-1.5 px-1.5">
                    <input type="number" value="0.00" min="0" step="0.01" oninput="calcularFila(this, '${target}')" class="item-price w-full text-right px-1.5 py-1 font-semibold text-slate-800 bg-transparent border border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded focus:outline-none">
                </td>
                <td class="print-hide-col py-1.5 px-1.5 text-center item-stock-status">
                    <span class="text-[11px] text-slate-400">Manual</span>
                </td>
                <td class="py-2 px-2.5 text-right font-extrabold text-slate-900 item-total">0.00</td>
                <td class="no-print py-1.5 px-1 text-center">
                    <button type="button" onclick="eliminarFila(this, '${target}')" title="Eliminar fila" class="text-slate-400 hover:text-red-600 p-1 rounded transition">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </td>
            `;

            tbody.appendChild(tr);
            renumerarFilas(target);
            lucide.createIcons();
            return tr;
        }

        function onDetailInputChange(inputEl, target) {
            const tr = inputEl.closest('tr');
            if (tr && tr.dataset.productId) {
                const prod = productsDB.find(p => p.id === tr.dataset.productId);
                if (!prod || prod.detail.toLowerCase() !== inputEl.value.trim().toLowerCase()) {
                    delete tr.dataset.productId;
                    actualizarCeldaEstadoStockFila(tr, null);
                    validarDisponibilidadDocumento(target);
                }
            }
            abrirInlineAutocomplete(inputEl, target);
        }

        function eliminarFila(btn, target = 'quote') {
            const tbodyId = target === 'sale' ? 'saleItemsTableBody' : 'itemsTableBody';
            const tbody = document.getElementById(tbodyId);
            if (tbody.children.length <= 1) {
                mostrarToast('Debe existir al menos una fila en el formulario', 'info');
                return;
            }
            btn.closest('tr').remove();
            renumerarFilas(target);
            calcularTotales(target);
            validarDisponibilidadDocumento(target);
        }

        function renumerarFilas(target = 'quote') {
            const tbodyId = target === 'sale' ? 'saleItemsTableBody' : 'itemsTableBody';
            document.querySelectorAll(`#${tbodyId} tr`).forEach((row, idx) => {
                row.querySelector('.row-number').textContent = idx + 1;
            });
        }

        function calcularFila(input, target = 'quote') {
            const tr = input.closest('tr');
            const qty = parseFloat(tr.querySelector('.item-qty').value) || 0;
            const price = parseFloat(tr.querySelector('.item-price').value) || 0;
            tr.querySelector('.item-total').textContent = formatearMoneda(qty * price, false);

            if (tr.dataset.productId) {
                const prod = productsDB.find(p => p.id === tr.dataset.productId);
                actualizarCeldaEstadoStockFila(tr, prod || null);
            }

            calcularTotales(target);
            validarDisponibilidadDocumento(target);
        }

        function calcularTotales(target = 'quote') {
            const isSale = target === 'sale';
            const tbodyId = isSale ? 'saleItemsTableBody' : 'itemsTableBody';
            let subtotal = 0;

            document.querySelectorAll(`#${tbodyId} tr`).forEach(tr => {
                const qty = parseFloat(tr.querySelector('.item-qty').value) || 0;
                const price = parseFloat(tr.querySelector('.item-price').value) || 0;
                subtotal += qty * price;
            });

            const discount = parseFloat(document.getElementById(isSale ? 'saleDiscountInput' : 'discountInput').value) || 0;
            const grandTotal = Math.max(0, subtotal - discount);

            document.getElementById(isSale ? 'saleDisplaySubtotal' : 'displaySubtotal').textContent = formatearMoneda(subtotal, true);
            document.getElementById(isSale ? 'saleDisplayGrandTotal' : 'displayGrandTotal').textContent = formatearMoneda(grandTotal, true);
        }

        function validarDisponibilidadDocumento(target) {
            const isSale = target === 'sale';
            const tbodyId = isSale ? 'saleItemsTableBody' : 'itemsTableBody';
            const warningBox = document.getElementById(isSale ? 'saleStockWarningBox' : 'quoteStockWarningBox');
            const warningText = document.getElementById(isSale ? 'saleStockWarningText' : 'quoteStockWarningText');
            const warnings = [];

            document.querySelectorAll(`#${tbodyId} tr`).forEach(tr => {
                const prodId = tr.dataset.productId;
                if (!prodId) return;
                const prod = productsDB.find(p => p.id === prodId);
                if (!prod) return;

                actualizarCeldaEstadoStockFila(tr, prod);
                const qty = parseFloat(tr.querySelector('.item-qty').value) || 0;

                if (prod.availability === 'En Stock' && prod.stock <= 0) {
                    warnings.push(`• <strong>${escapeHtml(prod.detail)} (${escapeHtml(prod.brand)} ${escapeHtml(prod.model)})</strong>: NO hay el ítem disponible en stock (Stock actual: 0).`);
                } else if (prod.availability === 'En Stock' && qty > prod.stock) {
                    warnings.push(`• <strong>${escapeHtml(prod.detail)}</strong>: solicitaste <strong>${qty}</strong> unidad(es), pero solo hay <strong>${prod.stock}</strong> disponibles en stock.`);
                }
            });

            if (warnings.length > 0) {
                warningText.innerHTML = `<p class="font-bold">Aviso de Disponibilidad en Stock:</p>` + warnings.map(w => `<p>${w}</p>`).join('');
                warningBox.classList.remove('hidden');
            } else {
                warningBox.classList.add('hidden');
                warningText.innerHTML = '';
            }
        }

        // =========================================================
        // CONVERSIÓN COTIZACIÓN -> NOTA DE VENTA Y REGISTRO DE VENTA
        // =========================================================
        function convertirCotizacionAVenta() {
            const quoteRows = Array.from(document.querySelectorAll('#itemsTableBody tr')).filter(tr => {
                return tr.querySelector('.item-detail').value.trim() !== '' || (parseFloat(tr.querySelector('.item-price').value) || 0) > 0;
            });

            if (quoteRows.length === 0) {
                mostrarToast('Agrega al menos un producto a la cotización antes de convertir', 'info');
                return;
            }

            document.getElementById('saleClientName').value = document.getElementById('clientName').value;
            document.getElementById('saleClientNit').value = document.getElementById('clientNit').value;
            document.getElementById('saleClientNote').value = document.getElementById('clientPhone').value;
            document.getElementById('saleDiscountInput').value = document.getElementById('discountInput').value || 0;

            const saleTbody = document.getElementById('saleItemsTableBody');
            saleTbody.innerHTML = '';

            quoteRows.forEach(qRow => {
                const sRow = agregarFila('sale');
                const prodId = qRow.dataset.productId || '';
                if (prodId) {
                    sRow.dataset.productId = prodId;
                    const prod = productsDB.find(p => p.id === prodId);
                    actualizarCeldaEstadoStockFila(sRow, prod || null);
                }
                sRow.querySelector('.item-detail').value = qRow.querySelector('.item-detail').value;
                sRow.querySelector('.item-brand').value = qRow.querySelector('.item-brand').value;
                sRow.querySelector('.item-model').value = qRow.querySelector('.item-model').value;
                sRow.querySelector('.item-color').value = qRow.querySelector('.item-color').value;
                sRow.querySelector('.item-unit').value = qRow.querySelector('.item-unit').value;
                sRow.querySelector('.item-qty').value = qRow.querySelector('.item-qty').value;
                sRow.querySelector('.item-price').value = qRow.querySelector('.item-price').value;
                calcularFila(sRow.querySelector('.item-qty'), 'sale');
            });

            cambiarPestana('sale');
            mostrarToast('Cotización trasladada a Nota de Venta con todos sus campos.', 'success');
        }

        function confirmarVenta(conImpresion = false) {
            const clientName = document.getElementById('saleClientName').value.trim();
            const clientNit = document.getElementById('saleClientNit').value.trim();
            const saleNum = document.getElementById('saleNumber').value.trim() || formatearCorrelativo(businessConfig.salePrefix, businessConfig.saleNextSeq);
            const saleDate = document.getElementById('saleDate').value;
            const paymentMethod = document.getElementById('salePaymentMethod').value;

            const items = [];
            let subtotal = 0;

            document.querySelectorAll('#saleItemsTableBody tr').forEach(tr => {
                const detail = tr.querySelector('.item-detail').value.trim();
                const brand = tr.querySelector('.item-brand').value.trim();
                const model = tr.querySelector('.item-model').value.trim();
                const color = tr.querySelector('.item-color').value.trim();
                const unit = tr.querySelector('.item-unit').value.trim() || 'Unidad';
                const qty = parseFloat(tr.querySelector('.item-qty').value) || 0;
                const price = parseFloat(tr.querySelector('.item-price').value) || 0;
                const prodId = tr.dataset.productId || '';

                if (detail !== '' && qty > 0) {
                    const lineTotal = qty * price;
                    subtotal += lineTotal;
                    items.push({ productId: prodId, detail, brand, model, color, unit, qty, price, total: lineTotal });
                }
            });

            if (items.length === 0) {
                mostrarToast('Agrega al menos un producto con cantidad mayor a 0 para registrar la venta', 'error');
                return;
            }

            const discount = parseFloat(document.getElementById('saleDiscountInput').value) || 0;
            const grandTotal = Math.max(0, subtotal - discount);

            const exceededItems = items.filter(it => {
                if (!it.productId) return false;
                const prod = productsDB.find(p => p.id === it.productId);
                return prod && prod.availability === 'En Stock' && it.qty > prod.stock;
            });

            const ejecutarRegistro = () => {
                let updatedCount = 0;
                let deliveredCount = 0;

                items.forEach(it => {
                    if (!it.productId) return;
                    const prod = productsDB.find(p => p.id === it.productId);
                    if (!prod) return;

                    if (prod.stock > 0) {
                        prod.stock = Math.max(0, prod.stock - it.qty);
                        updatedCount++;
                    }
                    if (prod.availability === 'A Pedido' && prod.deliveryStatus === 'NO ENTREGADO') {
                        prod.deliveryStatus = 'ENTREGADO';
                        deliveredCount++;
                    }
                });

                guardarProductosDB();

                salesHistory.unshift({
                    id: 'sale_' + Date.now(),
                    number: saleNum,
                    date: saleDate,
                    createdAt: new Date().toLocaleString('es-BO'),
                    clientName: clientName || 'Cliente General',
                    clientNit: clientNit || 'S/N',
                    clientNote: document.getElementById('saleClientNote').value.trim(),
                    notes: document.getElementById('saleNotes').value.trim(),
                    paymentMethod,
                    items,
                    subtotal,
                    discount,
                    total: grandTotal,
                    status: 'ACTIVA'
                });

                guardarHistorialVentas();
                renderizarHistorialVentas();
                renderizarReporteCaja();

                if (conImpresion) {
                    aplicarFormatoImpresionMediaCarta('vertical');
                    const originalTitle = document.title;
                    document.title = `${saleNum}_${clientName || 'Cliente'}`;
                    window.print();
                    document.title = originalTitle;
                }

                businessConfig.saleNextSeq += 1;
                localStorage.setItem(STORAGE_KEY, JSON.stringify(businessConfig));
                nuevaNotaVenta(false);

                let msg = `Venta ${saleNum} registrada.`;
                if (updatedCount > 0) msg += ` Stock descontado en ${updatedCount} ítem(s).`;
                if (deliveredCount > 0) msg += ` ${deliveredCount} pedido(s) marcados como ENTREGADO.`;
                mostrarToast(msg, 'success');
                if (!conImpresion) {
                    mostrarAlertaExito('Venta registrada con éxito', msg);
                }
            };

            if (exceededItems.length > 0) {
                pedirConfirmacion(
                    'Stock Insuficiente en Inventario',
                    'Uno o más productos no tienen stock suficiente (quedarán en 0). ¿Deseas confirmar la venta de todas formas?',
                    ejecutarRegistro
                );
            } else {
                ejecutarRegistro();
            }
        }

        function nuevaNotaVenta(notificar = false) {
            actualizarNumeroVentaUI();
            document.getElementById('saleClientName').value = '';
            document.getElementById('saleClientNit').value = '';
            document.getElementById('saleClientNote').value = '';
            document.getElementById('saleDiscountInput').value = '0';
            establecerFechaHoy();

            const tbody = document.getElementById('saleItemsTableBody');
            tbody.innerHTML = '';
            agregarFila('sale');
            calcularTotales('sale');
            validarDisponibilidadDocumento('sale');

            if (notificar) mostrarToast(`Lista para ${document.getElementById('saleNumber').value}`, 'info');
        }

        function cargarHistorialVentas() {
            try {
                const saved = localStorage.getItem(SALES_STORAGE_KEY);
                if (saved) salesHistory = JSON.parse(saved) || [];
            } catch (e) {
                salesHistory = [];
            }
            actualizarBadgesVentas();
        }

        function guardarHistorialVentas() {
            localStorage.setItem(SALES_STORAGE_KEY, JSON.stringify(salesHistory));
            actualizarBadgesVentas();
            sincronizarColeccionNube('salesHistory', salesHistory);
        }

        function actualizarBadgesVentas() {
            const activas = salesHistory.filter(s => s.status !== 'ANULADA');
            const totalRevenue = activas.reduce((acc, s) => acc + (parseFloat(s.total) || 0), 0);
            const hoyStr = new Date().toISOString().slice(0, 10);
            const todayRevenue = activas
                .filter(s => s.date === hoyStr)
                .reduce((acc, s) => acc + (parseFloat(s.total) || 0), 0);
            const totalUnitsSold = activas.reduce((acc, s) => {
                return acc + (s.items || []).reduce((sum, it) => sum + (parseFloat(it.qty) || 0), 0);
            }, 0);

            document.getElementById('badgeSalesCount').textContent = activas.length;
            document.getElementById('salesHistoryTotalBadge').textContent = salesHistory.length;

            const elTotalRev = document.getElementById('statTotalRevenue');
            const elTodayRev = document.getElementById('statTodayRevenue');
            const elSalesCnt = document.getElementById('statActiveSalesCount');
            const elUnitsSold = document.getElementById('statTotalUnitsSold');
            if (elTotalRev) elTotalRev.textContent = formatearMoneda(totalRevenue, true);
            if (elTodayRev) elTodayRev.textContent = formatearMoneda(todayRevenue, true);
            if (elSalesCnt) elSalesCnt.textContent = activas.length;
            if (elUnitsSold) elUnitsSold.textContent = totalUnitsSold;
        }

        function toggleHistorialVentas() {
            const panel = document.getElementById('salesHistoryPanel');
            const label = document.getElementById('toggleHistoryLabel');
            historyVisible = !historyVisible;
            panel.classList.toggle('hidden', !historyVisible);
            label.textContent = historyVisible ? 'Ocultar' : 'Mostrar';
        }

        function renderizarHistorialVentas() {
            const tbody = document.getElementById('salesHistoryTableBody');
            if (!tbody) return;

            const query = (document.getElementById('saleHistorySearch')?.value || '').toLowerCase().trim();
            const filteredSales = salesHistory.filter(s => {
                if (!query) return true;
                const itemsTxt = (s.items || []).map(i => `${i.detail} ${i.brand} ${i.model}`).join(' ');
                return `${s.number} ${s.date} ${s.clientName} ${s.clientNit} ${itemsTxt}`.toLowerCase().includes(query);
            });

            if (filteredSales.length === 0) {
                tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-slate-400">No hay Notas de Venta registradas que coincidan con la búsqueda.</td></tr>`;
                return;
            }

            tbody.innerHTML = filteredSales.map(s => {
                const isCancelled = s.status === 'ANULADA';
                const summary = s.items.map(i => `${i.qty}x ${i.detail} (${i.brand || ''} ${i.model || ''})`).join(', ');
                const statusBadge = isCancelled
                    ? `<span class="inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700">ANULADA</span>`
                    : `<span class="inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">CONFIRMADA</span>`;

                return `
                    <tr class="${isCancelled ? 'bg-slate-50/60 opacity-70' : 'hover:bg-slate-50'}">
                        <td class="py-2.5 px-3 font-extrabold text-slate-900">${escapeHtml(s.number)}</td>
                        <td class="py-2.5 px-3 text-slate-600 text-xs">
                            <span class="font-semibold block">${escapeHtml(s.date)}</span>
                            ${s.createdAt ? `<span class="text-[10px] text-slate-400">${escapeHtml(s.createdAt)}</span>` : ''}
                        </td>
                        <td class="py-2.5 px-3">
                            <span class="font-semibold text-slate-800 block">${escapeHtml(s.clientName)}</span>
                            <span class="text-[11px] text-slate-500">NIT/CI: ${escapeHtml(s.clientNit)} • ${escapeHtml(s.paymentMethod || 'Efectivo')}</span>
                        </td>
                        <td class="py-2.5 px-3 text-xs text-slate-600 max-w-xs truncate" title="${escapeHtml(summary)}">${escapeHtml(summary)}</td>
                        <td class="py-2.5 px-3 text-right font-extrabold text-emerald-700">${formatearMoneda(s.total, true)}</td>
                        <td class="py-2.5 px-3 text-center">${statusBadge}</td>
                        <td class="py-2.5 px-3">
                            <div class="flex items-center justify-center gap-1">
                                <button type="button" onclick="verDocumentoPDFHistorial('sale', '${s.id}')" title="Ver / Descargar en PDF sin volver a imprimir" class="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition"><i data-lucide="file-text" class="w-3.5 h-3.5"></i><span>PDF</span></button>
                                <button type="button" onclick="reimprimirVenta('${s.id}')" title="Cargar en formulario" class="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-lucide="eye" class="w-4 h-4"></i></button>
                                ${!isCancelled ? `<button type="button" onclick="anularVenta('${s.id}')" title="Anular y devolver stock" class="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold text-rose-600 hover:bg-rose-50 rounded-lg border border-rose-200"><i data-lucide="undo-2" class="w-3.5 h-3.5"></i><span>Anular</span></button>` : ''}
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

            lucide.createIcons();
        }

        function anularVenta(saleId) {
            const sale = salesHistory.find(s => s.id === saleId);
            if (!sale || sale.status === 'ANULADA') return;

            pedirConfirmacion(
                `Anular Nota de Venta ${sale.number}`,
                'Al anular esta venta, todas las cantidades vendidas se devolverán automáticamente al stock de la Base de Datos. ¿Continuar?',
                () => {
                    sale.items.forEach(it => {
                        if (!it.productId) return;
                        const prod = productsDB.find(p => p.id === it.productId);
                        if (prod) prod.stock = (parseInt(prod.stock) || 0) + (parseFloat(it.qty) || 0);
                    });
                    sale.status = 'ANULADA';
                    guardarProductosDB();
                    guardarHistorialVentas();
                    renderizarHistorialVentas();
                    renderizarReporteCaja();
                    validarDisponibilidadDocumento('sale');
                    mostrarToast(`Venta ${sale.number} anulada y stock restaurado`, 'info');
                }
            );
        }

        function reimprimirVenta(saleId) {
            const sale = salesHistory.find(s => s.id === saleId);
            if (!sale) return;

            document.getElementById('saleNumber').value = sale.number;
            document.getElementById('saleDate').value = sale.date;
            document.getElementById('salePaymentMethod').value = sale.paymentMethod || 'Efectivo';
            document.getElementById('saleClientName').value = sale.clientName;
            document.getElementById('saleClientNit').value = sale.clientNit;
            document.getElementById('saleDiscountInput').value = sale.discount || 0;

            const tbody = document.getElementById('saleItemsTableBody');
            tbody.innerHTML = '';
            sale.items.forEach(it => {
                const tr = agregarFila('sale');
                if (it.productId) {
                    tr.dataset.productId = it.productId;
                    const prod = productsDB.find(p => p.id === it.productId);
                    actualizarCeldaEstadoStockFila(tr, prod || null);
                }
                tr.querySelector('.item-detail').value = it.detail || it.desc || '';
                tr.querySelector('.item-brand').value = it.brand || '';
                tr.querySelector('.item-model').value = it.model || '';
                tr.querySelector('.item-color').value = it.color || '';
                tr.querySelector('.item-unit').value = it.unit || 'Unidad';
                tr.querySelector('.item-qty').value = it.qty;
                tr.querySelector('.item-price').value = it.price.toFixed(2);
                calcularFila(tr.querySelector('.item-qty'), 'sale');
            });

            window.scrollTo({ top: 0, behavior: 'smooth' });
            mostrarToast(`Datos de ${sale.number} cargados en el formulario`, 'info');
        }

        // =========================================================
        // CONFIGURACIÓN DE NEGOCIO, LOGO Y EXPORTACIONES
        // =========================================================
        function establecerFechaHoy() {
            const hoy = new Date();
            const fechaStr = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;
            document.getElementById('quoteDate').value = fechaStr;
            const srvDate = document.getElementById('serviceQuoteDate');
            if (srvDate) srvDate.value = fechaStr;
            document.getElementById('saleDate').value = fechaStr;
        }

        function formatearCorrelativo(prefix, num) {
            return `${prefix}${String(num).padStart(4, '0')}`;
        }

        function actualizarNumeroCotizacionUI() {
            const correlativo = formatearCorrelativo(businessConfig.prefix, businessConfig.nextSeq);
            document.getElementById('quoteNumber').value = correlativo;
            const srvNum = document.getElementById('serviceQuoteNumber');
            if (srvNum) srvNum.value = correlativo;
        }

        function actualizarNumeroVentaUI() {
            document.getElementById('saleNumber').value = formatearCorrelativo(businessConfig.salePrefix, businessConfig.saleNextSeq);
        }

        function cargarConfiguracion() {
            try {
                const saved = localStorage.getItem(STORAGE_KEY);
                if (saved) businessConfig = { ...businessConfig, ...JSON.parse(saved) };
            } catch (e) {}
            aplicarConfiguracionUI();
            cargarFormularioNegocio();
        }

        function cargarFormularioNegocio() {
            document.getElementById('cfgName').value = businessConfig.name;
            document.getElementById('cfgNit').value = businessConfig.nit || '';
            document.getElementById('cfgTagline').value = businessConfig.tagline;
            document.getElementById('cfgPhone').value = businessConfig.phone;
            document.getElementById('cfgEmail').value = businessConfig.email || '';
            document.getElementById('cfgAddress').value = businessConfig.address;
            document.getElementById('cfgSocial1').value = businessConfig.social1;
            document.getElementById('cfgSocial2').value = businessConfig.social2;
            document.getElementById('cfgCurrency').value = businessConfig.currency;
            document.getElementById('cfgNextSeq').value = businessConfig.nextSeq;
            document.getElementById('cfgPrefix').value = businessConfig.prefix;
            document.getElementById('cfgSaleNextSeq').value = businessConfig.saleNextSeq || 1;
            document.getElementById('cfgSalePrefix').value = businessConfig.salePrefix || 'NV-';

            tempLogoBase64 = businessConfig.logo || '';
            actualizarVistaPreviaLogoModal();
        }

        function aplicarConfiguracionUI() {
            ['', 'sale', 'service'].forEach(prefix => {
                const getEl = (id) => {
                    const targetId = prefix
                        ? `${prefix}${id.charAt(0).toUpperCase()}${id.slice(1)}`
                        : `${id.charAt(0).toLowerCase()}${id.slice(1)}`;
                    return document.getElementById(targetId);
                };

                const elName = getEl('DisplayBusinessName');
                const elTagline = getEl('DisplayBusinessTagline');
                const elNit = getEl('DisplayBusinessNit');
                const elEmail = getEl('DisplayBusinessEmail');
                const elPhone = getEl('DisplayBusinessPhone');
                const elAddress = getEl('DisplayBusinessAddress');

                if (elName) elName.textContent = businessConfig.name || 'MSCONFIG';
                if (elTagline) elTagline.textContent = businessConfig.tagline || '';
                if (elNit) elNit.textContent = businessConfig.nit || '';
                if (elEmail) elEmail.textContent = businessConfig.email || '';
                if (elPhone) elPhone.textContent = businessConfig.phone || '';
                if (elAddress) elAddress.textContent = businessConfig.address || '';

                const rowNit = getEl('RowNitBusiness');
                const rowEmail = getEl('RowEmail');
                const rowPhone = getEl('RowPhone');
                const rowAddress = getEl('RowAddress');
                const rowSocials = getEl('RowSocials');
                if (rowNit) rowNit.style.display = (businessConfig.nit || businessConfig.email) ? 'flex' : 'none';
                if (rowEmail) rowEmail.style.display = businessConfig.email ? 'inline-flex' : 'none';
                if (rowPhone) rowPhone.style.display = businessConfig.phone ? 'flex' : 'none';
                if (rowAddress) rowAddress.style.display = businessConfig.address ? 'flex' : 'none';
                if (rowSocials) rowSocials.style.display = (businessConfig.social1 || businessConfig.social2) ? 'flex' : 'none';

                const s1 = getEl('DisplaySocial1');
                const s2 = getEl('DisplaySocial2');
                if (s1) {
                    if (businessConfig.social1) {
                        s1.innerHTML = `${FACEBOOK_ICON_SVG} <span>${escapeHtml(businessConfig.social1)}</span>`;
                        s1.classList.remove('hidden');
                    } else {
                        s1.classList.add('hidden');
                    }
                }

                if (s2) {
                    if (businessConfig.social2) {
                        s2.innerHTML = `${INSTAGRAM_ICON_SVG} <span>${escapeHtml(businessConfig.social2)}</span>`;
                        s2.classList.remove('hidden');
                    } else {
                        s2.classList.add('hidden');
                    }
                }

                const imgLogo = getEl('DisplayLogo');
                const placeholder = getEl('LogoPlaceholder');
                if (imgLogo && placeholder) {
                    if (businessConfig.logo) {
                        imgLogo.src = businessConfig.logo;
                        imgLogo.classList.remove('hidden');
                        placeholder.classList.add('hidden');
                    } else {
                        imgLogo.src = '';
                        imgLogo.classList.add('hidden');
                        placeholder.classList.remove('hidden');
                    }
                }
            });

            const activeLogoSrc = businessConfig.logo || DEFAULT_MSCONFIG_LOGO;
            const headerBrandLogo = document.getElementById('headerBrandLogo');
            const loginBrandLogo = document.getElementById('loginBrandLogo');
            const appFavicon = document.getElementById('appFavicon');
            if (headerBrandLogo) headerBrandLogo.src = activeLogoSrc;
            if (loginBrandLogo) loginBrandLogo.src = activeLogoSrc;
            if (appFavicon) appFavicon.href = activeLogoSrc;

            document.querySelectorAll('.currency-symbol').forEach(el => el.textContent = businessConfig.currency);
            const footerText = `${businessConfig.name} • ${businessConfig.phone} • ${businessConfig.email || ''} • Trinidad - Beni`;
            const footerQuote = document.getElementById('footerBusinessInfo');
            const footerService = document.getElementById('serviceFooterBusinessInfo');
            const footerSale = document.getElementById('saleFooterBusinessInfo');
            if (footerQuote) footerQuote.textContent = footerText;
            if (footerService) footerService.textContent = footerText;
            if (footerSale) footerSale.textContent = footerText;

            calcularTotales('quote');
            calcularTotalesServicios();
            calcularTotales('sale');
            actualizarEstadisticasInventario();
            actualizarBadgesVentas();
            lucide.createIcons();
        }

        function guardarCotizacionEnHistorial(silencioso = false) {
            const clientName = document.getElementById('clientName').value.trim();
            const clientNit = document.getElementById('clientNit').value.trim();
            const clientPhone = document.getElementById('clientPhone').value.trim();
            const quoteNum = document.getElementById('quoteNumber').value.trim() || formatearCorrelativo(businessConfig.prefix, businessConfig.nextSeq);
            const quoteDate = document.getElementById('quoteDate').value;
            const quoteValidity = document.getElementById('quoteValidity').value.trim() || '15 días';
            const quoteDeliveryTime = document.getElementById('quoteDeliveryTime')?.value.trim() || '3 días';
            const quoteNotes = document.getElementById('quoteNotes').value.trim();

            const items = [];
            let subtotal = 0;

            document.querySelectorAll('#itemsTableBody tr').forEach(tr => {
                const detail = tr.querySelector('.item-detail').value.trim();
                const brand = tr.querySelector('.item-brand').value.trim();
                const model = tr.querySelector('.item-model').value.trim();
                const color = tr.querySelector('.item-color').value.trim();
                const unit = tr.querySelector('.item-unit').value.trim() || 'Unidad';
                const qty = parseFloat(tr.querySelector('.item-qty').value) || 0;
                const price = parseFloat(tr.querySelector('.item-price').value) || 0;
                const prodId = tr.dataset.productId || '';

                if (detail !== '' || price > 0) {
                    const lineTotal = qty * price;
                    subtotal += lineTotal;
                    items.push({ productId: prodId, detail, brand, model, color, unit, qty, price, total: lineTotal });
                }
            });

            if (items.length === 0) {
                if (!silencioso) mostrarToast('Agrega al menos un producto antes de guardar la cotización', 'error');
                return false;
            }

            const discount = parseFloat(document.getElementById('discountInput').value) || 0;
            const grandTotal = Math.max(0, subtotal - discount);

            const record = {
                id: 'quote_' + Date.now(),
                number: quoteNum,
                date: quoteDate,
                validity: quoteValidity,
                deliveryTime: quoteDeliveryTime,
                savedAt: new Date().toLocaleString('es-BO'),
                clientName: clientName || 'Cliente General',
                clientNit: clientNit || 'S/N',
                clientPhone,
                notes: quoteNotes,
                items,
                subtotal,
                discount,
                total: grandTotal,
                status: 'EMITIDA'
            };

            const existingIdx = quotesHistory.findIndex(q => q.number === quoteNum);
            if (existingIdx !== -1) {
                record.id = quotesHistory[existingIdx].id;
                quotesHistory[existingIdx] = record;
            } else {
                quotesHistory.unshift(record);
            }

            guardarHistorialCotizaciones();
            renderizarHistorialCotizaciones();

            if (!silencioso) {
                mostrarToast(`Cotización ${quoteNum} guardada en el archivo histórico`, 'success');
                mostrarAlertaExito('Guardado con éxito', `Cotización ${quoteNum} guardada en el archivo histórico.`);
            }
            return true;
        }

        function cargarHistorialCotizaciones() {
            try {
                const saved = localStorage.getItem(QUOTES_STORAGE_KEY);
                if (saved) quotesHistory = JSON.parse(saved) || [];
            } catch (e) {
                quotesHistory = [];
            }
            actualizarBadgeCotizaciones();
        }

        function guardarHistorialCotizaciones() {
            localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(quotesHistory));
            actualizarBadgeCotizaciones();
            sincronizarColeccionNube('quotesHistory', quotesHistory);
        }

        function actualizarBadgeCotizaciones() {
            const badge = document.getElementById('quotesHistoryTotalBadge');
            if (badge) badge.textContent = quotesHistory.length;
        }

        function toggleHistorialCotizaciones() {
            const panel = document.getElementById('quotesHistoryPanel');
            const label = document.getElementById('toggleQuotesHistoryLabel');
            quotesHistoryVisible = !quotesHistoryVisible;
            panel.classList.toggle('hidden', !quotesHistoryVisible);
            label.textContent = quotesHistoryVisible ? 'Ocultar' : 'Mostrar';
        }

        function renderizarHistorialCotizaciones() {
            const tbody = document.getElementById('quotesHistoryTableBody');
            if (!tbody) return;

            const query = (document.getElementById('quoteHistorySearch')?.value || '').toLowerCase().trim();
            const filtered = quotesHistory.filter(q => {
                if (!query) return true;
                const itemsTxt = (q.items || []).map(i => `${i.detail} ${i.brand} ${i.model}`).join(' ');
                return `${q.number} ${q.date} ${q.clientName} ${q.clientNit} ${itemsTxt}`.toLowerCase().includes(query);
            });

            if (filtered.length === 0) {
                tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-slate-400">Aún no hay cotizaciones guardadas en el archivo histórico.</td></tr>`;
                return;
            }

            tbody.innerHTML = filtered.map(q => {
                const summary = (q.items || []).map(i => `${i.qty}x ${i.detail} (${i.brand || ''} ${i.model || ''})`).join(', ');
                return `
                    <tr class="hover:bg-slate-50 transition">
                        <td class="py-2.5 px-3 font-extrabold text-blue-700">${escapeHtml(q.number)}</td>
                        <td class="py-2.5 px-3 text-slate-600 text-xs">
                            <span class="font-semibold block">${escapeHtml(q.date)}</span>
                            <span class="text-[10px] text-slate-400 block">Validez: ${escapeHtml(q.validity || '15 días')}</span>
                            <span class="text-[10px] text-slate-400 block">Entrega: ${escapeHtml(q.deliveryTime || '3 días')}</span>
                        </td>
                        <td class="py-2.5 px-3">
                            <span class="font-semibold text-slate-800 block">${escapeHtml(q.clientName)}</span>
                            <span class="text-[11px] text-slate-500">NIT/CI: ${escapeHtml(q.clientNit)}</span>
                        </td>
                        <td class="py-2.5 px-3 text-xs text-slate-600 max-w-xs truncate" title="${escapeHtml(summary)}">${escapeHtml(summary)}</td>
                        <td class="py-2.5 px-3 text-right font-extrabold text-slate-900">${formatearMoneda(q.total, true)}</td>
                        <td class="py-2.5 px-3 text-center">
                            <span class="inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-800">${escapeHtml(q.status || 'EMITIDA')}</span>
                        </td>
                        <td class="py-2.5 px-3">
                            <div class="flex items-center justify-center gap-1">
                                <button type="button" onclick="verDocumentoPDFHistorial('quote', '${q.id}')" title="Ver / Descargar en PDF sin volver a imprimir" class="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition"><i data-lucide="file-text" class="w-3.5 h-3.5"></i><span>PDF</span></button>
                                <button type="button" onclick="cargarCotizacionGuardada('${q.id}')" title="Editar en formulario" class="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><i data-lucide="eye" class="w-4 h-4"></i></button>
                                <button type="button" onclick="convertirCotizacionGuardadaAVenta('${q.id}')" title="Convertir esta cotización en Nota de Venta" class="px-2 py-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg">Vender</button>
                                <button type="button" onclick="eliminarCotizacionGuardada('${q.id}')" title="Eliminar del archivo" class="p-1.5 text-slate-400 hover:text-red-600 rounded-lg"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

            lucide.createIcons();
        }

        function cargarCotizacionGuardada(quoteId) {
            const q = quotesHistory.find(item => item.id === quoteId);
            if (!q) return;

            cambiarPestana('quote');
            document.getElementById('quoteNumber').value = q.number;
            document.getElementById('quoteDate').value = q.date;
            document.getElementById('quoteValidity').value = q.validity || '15 días';
            const delEl = document.getElementById('quoteDeliveryTime');
            if (delEl) delEl.value = q.deliveryTime || '3 días';
            document.getElementById('clientName').value = q.clientName;
            document.getElementById('clientNit').value = q.clientNit;
            document.getElementById('clientPhone').value = q.clientPhone || '';
            document.getElementById('quoteNotes').value = q.notes || '';
            document.getElementById('discountInput').value = q.discount || 0;

            const tbody = document.getElementById('itemsTableBody');
            tbody.innerHTML = '';
            (q.items || []).forEach(it => {
                const tr = agregarFila('quote');
                if (it.productId) {
                    tr.dataset.productId = it.productId;
                    const prod = productsDB.find(p => p.id === it.productId);
                    actualizarCeldaEstadoStockFila(tr, prod || null);
                }
                tr.querySelector('.item-detail').value = it.detail || '';
                tr.querySelector('.item-brand').value = it.brand || '';
                tr.querySelector('.item-model').value = it.model || '';
                tr.querySelector('.item-color').value = it.color || '';
                tr.querySelector('.item-unit').value = it.unit || 'Unidad';
                tr.querySelector('.item-qty').value = it.qty;
                tr.querySelector('.item-price').value = (parseFloat(it.price) || 0).toFixed(2);
                calcularFila(tr.querySelector('.item-qty'), 'quote');
            });

            window.scrollTo({ top: 0, behavior: 'smooth' });
            mostrarToast(`Cotización ${q.number} cargada en el formulario`, 'info');
        }

        function convertirCotizacionGuardadaAVenta(quoteId) {
            cargarCotizacionGuardada(quoteId);
            convertirCotizacionAVenta();
        }

        function eliminarCotizacionGuardada(quoteId) {
            pedirConfirmacion(
                'Eliminar Cotización Guardada',
                '¿Deseas eliminar este registro del archivo histórico de cotizaciones?',
                () => {
                    quotesHistory = quotesHistory.filter(q => q.id !== quoteId);
                    guardarHistorialCotizaciones();
                    renderizarHistorialCotizaciones();
                    mostrarToast('Registro de cotización eliminado', 'info');
                }
            );
        }

        function imprimirCotizacion() {
            aplicarFormatoImpresionMediaCarta('vertical');
            guardarCotizacionEnHistorial(true);
            const clientName = document.getElementById('clientName').value.trim();
            const originalTitle = document.title;
            const quoteNum = document.getElementById('quoteNumber').value || 'Cotizacion';
            document.title = `${quoteNum}_${clientName || 'Cliente'}`;

            window.print();
            document.title = originalTitle;

            businessConfig.nextSeq += 1;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(businessConfig));
            setTimeout(() => {
                actualizarNumeroCotizacionUI();
                mostrarToast(`Cotización ${quoteNum} respaldada. Siguiente: ${document.getElementById('quoteNumber').value}`, 'success');
            }, 400);
        }

        function aplicarFormatoImpresionMediaCarta(orientacion = 'vertical') {
            const dynStyle = document.getElementById('dynamicPrintPageStyle');
            document.body.classList.remove('print-half-letter-vertical');
            if (dynStyle) {
                dynStyle.textContent = `@media print { @page { size: portrait !important; margin: 0mm !important; } }`;
            }
        }

        // =========================================================
        // VISOR PDF DIRECTO PARA HISTORIALES (VERTICAL CENTRADO)
        // =========================================================
        function construirHTMLMembretePDF(badgeText, badgeBgClass, boxBgClass, boxBorderClass, docNumber, docDate, extraLabel, extraValue, extraLabel2 = '', extraValue2 = '') {
            const logoHtml = businessConfig.logo
                ? `<div class="w-32 h-20 rounded-xl border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0 p-1"><img src="${businessConfig.logo}" alt="Logo" class="w-full h-full object-contain"></div>`
                : '';

            const social1Html = businessConfig.social1
                ? `<span class="inline-flex items-center gap-1.5">${FACEBOOK_ICON_SVG} <span>${escapeHtml(businessConfig.social1)}</span></span>`
                : '';
            const social2Html = businessConfig.social2
                ? `<span class="inline-flex items-center gap-1.5">${INSTAGRAM_ICON_SVG} <span>${escapeHtml(businessConfig.social2)}</span></span>`
                : '';

            const extraRow2Html = extraLabel2
                ? `<div class="flex items-center md:justify-end gap-1.5">
                       <span class="font-medium text-slate-500">${escapeHtml(extraLabel2)}:</span>
                       <span class="font-bold text-slate-900">${escapeHtml(extraValue2)}</span>
                   </div>`
                : '';

            return `
                <div class="flex flex-col md:flex-row justify-between items-start gap-4 border-b-2 border-slate-800 pb-4">
                    <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-2/3">
                        ${logoHtml}
                        <div class="space-y-1">
                            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight uppercase">${escapeHtml(businessConfig.name || 'MSCONFIG')}</h2>
                            <p class="text-xs sm:text-sm font-semibold text-sky-600">${escapeHtml(businessConfig.tagline || '')}</p>
                            <div class="pt-1 space-y-0.5 text-xs sm:text-sm text-slate-600">
                                <div class="flex flex-wrap items-center gap-x-3 gap-y-0.5 font-semibold text-slate-700">
                                    ${businessConfig.nit ? `<span>NIT: ${escapeHtml(businessConfig.nit)}</span>` : ''}
                                    ${businessConfig.email ? `<span class="font-medium text-slate-600">${escapeHtml(businessConfig.email)}</span>` : ''}
                                </div>
                                ${businessConfig.phone ? `<div>Tel: ${escapeHtml(businessConfig.phone)}</div>` : ''}
                                ${businessConfig.address ? `<div>Dir: ${escapeHtml(businessConfig.address)}</div>` : ''}
                                ${(social1Html || social2Html) ? `<div class="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-slate-700 font-semibold">${social1Html}${social2Html}</div>` : ''}
                            </div>
                        </div>
                    </div>

                    <div class="w-full md:w-auto ${boxBgClass} border ${boxBorderClass} rounded-xl p-3.5 text-left md:text-right shrink-0">
                        <span class="inline-block ${badgeBgClass} text-white text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md mb-1">
                            ${escapeHtml(badgeText)}
                        </span>
                        <div class="text-lg sm:text-xl font-extrabold text-slate-900">
                            N° ${escapeHtml(docNumber)}
                        </div>
                        <div class="mt-2 space-y-0.5 text-xs sm:text-sm text-slate-700">
                            <div class="flex items-center md:justify-end gap-1.5">
                                <span class="font-medium text-slate-500">Fecha:</span>
                                <span class="font-bold text-slate-900">${escapeHtml(docDate)}</span>
                            </div>
                            <div class="flex items-center md:justify-end gap-1.5">
                                <span class="font-medium text-slate-500">${escapeHtml(extraLabel)}:</span>
                                <span class="font-bold text-slate-900">${escapeHtml(extraValue)}</span>
                            </div>
                            ${extraRow2Html}
                        </div>
                    </div>
                </div>
            `;
        }

        function verDocumentoPDFHistorial(tipo, recordId) {
            let doc = null;
            if (tipo === 'quote') doc = quotesHistory.find(q => q.id === recordId);
            else if (tipo === 'serviceQuote') doc = serviceQuotesHistory.find(q => q.id === recordId);
            else if (tipo === 'sale') doc = salesHistory.find(s => s.id === recordId);

            if (!doc) return;

            const modal = document.getElementById('pdfPreviewModal');
            const titleEl = document.getElementById('pdfPreviewModalTitle');
            const subtitleEl = document.getElementById('pdfPreviewModalSubtitle');
            const contentEl = document.getElementById('pdfPreviewContent');

            const isService = tipo === 'serviceQuote';
            const isSale = tipo === 'sale';

            currentPdfPreviewOrientation = 'vertical';
            currentPdfPreviewDocTitle = `${doc.number}_${doc.clientName || 'Cliente'}`;

            titleEl.textContent = isService
                ? `Cotización de Servicios ${doc.number} — Vista PDF`
                : isSale
                    ? `Nota de Venta ${doc.number} — Vista PDF`
                    : `Cotización de Productos ${doc.number} — Vista PDF`;

            subtitleEl.textContent = 'Formato Vertical Centrado • Respaldo histórico (no altera numeración ni inventario)';

            const headerHtml = isService
                ? construirHTMLMembretePDF('Cotización de Servicios', 'bg-indigo-600', 'bg-indigo-50/70', 'border-indigo-200', doc.number, doc.date, 'Validez', doc.validity || '15 días')
                : isSale
                    ? construirHTMLMembretePDF('Nota de Venta', 'bg-emerald-600', 'bg-emerald-50/70', 'border-emerald-200', doc.number, doc.date, 'Pago', doc.paymentMethod || 'Efectivo')
                    : construirHTMLMembretePDF('Cotización', 'bg-blue-600', 'bg-slate-50', 'border-slate-200', doc.number, doc.date, 'Validez', doc.validity || '15 días', 'Tiempo de entrega', doc.deliveryTime || '3 días');

            const cancelledBanner = (isSale && doc.status === 'ANULADA')
                ? `<div class="my-3 px-4 py-2 rounded-xl bg-rose-100 border border-rose-300 text-rose-800 text-xs font-extrabold uppercase text-center">DOCUMENTO ANULADO EN EL SISTEMA</div>`
                : '';

            let tableHtml = '';
            if (isService) {
                const rows = (doc.items || []).map((it, idx) => `
                    <tr class="border-b border-slate-200">
                        <td class="py-2 px-3 text-center font-bold text-slate-500">${idx + 1}</td>
                        <td class="py-2 px-3 font-medium text-slate-900">${escapeHtml(it.detail || '')}</td>
                        <td class="py-2 px-3 text-right font-semibold text-slate-800">${it.qty}</td>
                        <td class="py-2 px-3 text-right font-semibold text-slate-800">${formatearMoneda(parseFloat(it.price) || 0, false)}</td>
                        <td class="py-2 px-3 text-right font-extrabold text-slate-900">${formatearMoneda(parseFloat(it.total) || ((parseFloat(it.qty) || 0) * (parseFloat(it.price) || 0)), false)}</td>
                    </tr>
                `).join('');

                tableHtml = `
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-indigo-950 text-white text-xs uppercase tracking-wider">
                                <th class="py-2 px-3 text-center w-12">Nro.</th>
                                <th class="py-2 px-3">Nombre / Detalle del Producto</th>
                                <th class="py-2 px-3 text-right w-20">Cant.</th>
                                <th class="py-2 px-3 text-right w-28">P. Unit.</th>
                                <th class="py-2 px-3 text-right w-28">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody class="text-sm">${rows}</tbody>
                    </table>
                `;
            } else {
                const theadBg = isSale ? 'bg-emerald-900' : 'bg-slate-900';
                const rows = (doc.items || []).map((it, idx) => `
                    <tr class="border-b border-slate-200">
                        <td class="py-2 px-2 text-center font-bold text-slate-500">${idx + 1}</td>
                        <td class="py-2 px-2.5 font-medium text-slate-900">${escapeHtml(it.detail || '')}</td>
                        <td class="py-2 px-2 text-slate-700">${escapeHtml(it.brand || '-')}</td>
                        <td class="py-2 px-2 text-slate-700">${escapeHtml(it.model || '-')}</td>
                        <td class="py-2 px-2 text-slate-700">${escapeHtml(it.color || '-')}</td>
                        <td class="py-2 px-2 text-center text-slate-700">${escapeHtml(it.unit || 'Unidad')}</td>
                        <td class="py-2 px-2 text-right font-semibold text-slate-800">${it.qty}</td>
                        <td class="py-2 px-2 text-right font-semibold text-slate-800">${formatearMoneda(parseFloat(it.price) || 0, false)}</td>
                        <td class="py-2 px-2.5 text-right font-extrabold text-slate-900">${formatearMoneda(parseFloat(it.total) || ((parseFloat(it.qty) || 0) * (parseFloat(it.price) || 0)), false)}</td>
                    </tr>
                `).join('');

                tableHtml = `
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="${theadBg} text-white text-xs uppercase tracking-wider">
                                <th class="py-2 px-2 text-center w-10">Nro.</th>
                                <th class="py-2 px-2.5">Nombre / Detalle del Producto</th>
                                <th class="py-2 px-2">Marca</th>
                                <th class="py-2 px-2">Modelo</th>
                                <th class="py-2 px-2">Color</th>
                                <th class="py-2 px-2 text-center">Unidad</th>
                                <th class="py-2 px-2 text-right">Cant.</th>
                                <th class="py-2 px-2 text-right">P. Unit.</th>
                                <th class="py-2 px-2.5 text-right">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody class="text-sm">${rows}</tbody>
                    </table>
                `;
            }

            const totalLabel = isSale ? 'TOTAL PAGADO:' : 'TOTAL GENERAL:';
            const totalColor = isService ? 'text-indigo-600' : isSale ? 'text-emerald-600' : 'text-blue-600';
            const contactValue = isSale ? (doc.clientNote || '-') : (doc.clientPhone || '-');
            const defaultNotes = isService
                ? 'Precios expresados en moneda local. El servicio incluye garantía técnica sobre el trabajo realizado. Gracias por su preferencia.'
                : isSale
                    ? 'Mercadería entregada a conformidad del cliente. Conserve esta Nota de Venta para respaldo y garantía.'
                    : 'Precios expresados en moneda local. Productos con disponibilidad "A Pedido" sujetos a confirmación de entrega. Gracias por su preferencia.';

            contentEl.innerHTML = `
                <div class="print-container bg-white rounded-2xl shadow-md border border-slate-200 p-5 sm:p-8 mx-auto max-w-3xl">
                    ${headerHtml}
                    ${cancelledBanner}

                    <div class="my-4 bg-slate-50/80 border border-slate-200 rounded-xl p-3.5">
                        <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs sm:text-sm">
                            <div class="sm:col-span-6">
                                <span class="text-slate-500 block font-medium">Cliente / Razón Social:</span>
                                <span class="font-bold text-slate-900 text-sm">${escapeHtml(doc.clientName || 'Cliente General')}</span>
                            </div>
                            <div class="sm:col-span-3">
                                <span class="text-slate-500 block font-medium">NIT / CI:</span>
                                <span class="font-bold text-slate-900 text-sm">${escapeHtml(doc.clientNit || 'S/N')}</span>
                            </div>
                            <div class="sm:col-span-3">
                                <span class="text-slate-500 block font-medium">Celular / Contacto:</span>
                                <span class="font-semibold text-slate-800 text-sm">${escapeHtml(contactValue)}</span>
                            </div>
                        </div>
                    </div>

                    <div class="my-4 overflow-x-auto rounded-xl border border-slate-200">
                        ${tableHtml}
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-12 gap-4 pt-3 border-t border-slate-200">
                        <div class="md:col-span-7 space-y-1">
                            <span class="block text-xs font-bold uppercase tracking-wider text-slate-500">Observaciones y Condiciones</span>
                            <p class="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-2.5">${escapeHtml(doc.notes || defaultNotes)}</p>
                        </div>
                        <div class="md:col-span-5">
                            <div class="bg-slate-50 rounded-xl p-3.5 border border-slate-200 space-y-1.5 text-sm">
                                <div class="flex justify-between items-center text-slate-600">
                                    <span>Subtotal:</span>
                                    <span class="font-semibold text-slate-800">${formatearMoneda(parseFloat(doc.subtotal) || 0, true)}</span>
                                </div>
                                <div class="flex justify-between items-center text-slate-600">
                                    <span>Descuento:</span>
                                    <span class="font-semibold text-slate-800">${formatearMoneda(parseFloat(doc.discount) || 0, true)}</span>
                                </div>
                                <div class="pt-1.5 border-t border-slate-300 flex justify-between items-center">
                                    <span class="text-base font-extrabold text-slate-900">${totalLabel}</span>
                                    <span class="text-xl font-extrabold ${totalColor}">${formatearMoneda(parseFloat(doc.total) || 0, true)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="print-hide-footer mt-6 pt-2.5 border-t border-slate-200 text-center text-xs text-slate-400">
                        <p>${escapeHtml(businessConfig.name)} • ${escapeHtml(businessConfig.phone)} • ${escapeHtml(businessConfig.email || '')} • Trinidad - Beni</p>
                    </div>
                </div>
            `;

            modal.classList.remove('hidden');
            lucide.createIcons();
        }

        function cerrarVisorPDF() {
            const modal = document.getElementById('pdfPreviewModal');
            if (modal) modal.classList.add('hidden');
            document.body.classList.remove('printing-history-pdf');
        }

        function descargarOImprimirDesdeVisorPDF() {
            aplicarFormatoImpresionMediaCarta('vertical');
            document.body.classList.add('printing-history-pdf');
            const originalTitle = document.title;
            document.title = currentPdfPreviewDocTitle;

            window.print();

            document.title = originalTitle;
            document.body.classList.remove('printing-history-pdf');
        }

        // Exportación / Importación JSON (Incluye usersDB) y CSV
        function exportarJSON() {
            const backupData = {
                version: 6,
                system: 'MSCONFIG Local Web System',
                exportedAt: new Date().toISOString(),
                usersDB,
                businessConfig,
                productsDB,
                quotesHistory,
                serviceQuotesHistory,
                salesHistory
            };
            descargarBlob(JSON.stringify(backupData, null, 2), `respaldo_msconfig_${new Date().toISOString().slice(0,10)}.json`, 'application/json');
            mostrarToast('Respaldo JSON completo (con usuarios, inventario, servicios y ventas) descargado', 'success');
        }

        function exportarCotizacionesCSV() {
            const headers = ['Nro Cotizacion', 'Fecha', 'Validez', 'Tiempo Entrega', 'Cliente', 'NIT/CI', 'Subtotal', 'Descuento', 'Total', 'Detalle'];
            const rows = quotesHistory.map(q => [
                `"${q.number}"`, `"${q.date}"`, `"${q.validity || '15 días'}"`, `"${q.deliveryTime || '3 días'}"`, `"${q.clientName.replace(/"/g, '""')}"`, `"${q.clientNit}"`,
                q.subtotal, q.discount, q.total,
                `"${(q.items || []).map(i => `${i.qty}x ${i.detail} (${i.brand} ${i.model})`).join(' | ').replace(/"/g, '""')}"`
            ]);
            descargarBlob('\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n'), `cotizaciones_msconfig_${new Date().toISOString().slice(0,10)}.csv`, 'text/csv;charset=utf-8;');
            mostrarToast('Historial de cotizaciones CSV descargado', 'success');
        }

        function procesarLogo(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = new Image();
                img.onload = function() {
                    const maxWidth = 640;
                    const scale = Math.min(1, maxWidth / img.width);
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.round(img.width * scale);
                    canvas.height = Math.round(img.height * scale);
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    tempLogoBase64 = canvas.toDataURL('image/png', 0.88);
                    actualizarVistaPreviaLogoModal();
                    mostrarToast('Logotipo optimizado y cargado', 'success');
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }

        function restaurarLogoMsConfig() {
            tempLogoBase64 = DEFAULT_MSCONFIG_LOGO;
            document.getElementById('logoFileInput').value = '';
            actualizarVistaPreviaLogoModal();
        }

        function eliminarLogo() {
            tempLogoBase64 = '';
            document.getElementById('logoFileInput').value = '';
            actualizarVistaPreviaLogoModal();
        }

        function actualizarVistaPreviaLogoModal() {
            const preview = document.getElementById('previewModalLogo');
            const icon = document.getElementById('previewModalIcon');
            if (tempLogoBase64) {
                preview.src = tempLogoBase64;
                preview.classList.remove('hidden');
                icon.classList.add('hidden');
            } else {
                preview.src = '';
                preview.classList.add('hidden');
                icon.classList.remove('hidden');
            }
        }

        function guardarConfiguracion(event) {
            event.preventDefault();
            businessConfig.name = document.getElementById('cfgName').value.trim();
            businessConfig.nit = document.getElementById('cfgNit').value.trim();
            businessConfig.tagline = document.getElementById('cfgTagline').value.trim();
            businessConfig.phone = document.getElementById('cfgPhone').value.trim();
            businessConfig.email = document.getElementById('cfgEmail').value.trim();
            businessConfig.address = document.getElementById('cfgAddress').value.trim();
            businessConfig.social1 = document.getElementById('cfgSocial1').value.trim();
            businessConfig.social2 = document.getElementById('cfgSocial2').value.trim();
            businessConfig.currency = document.getElementById('cfgCurrency').value;
            businessConfig.nextSeq = parseInt(document.getElementById('cfgNextSeq').value) || 1;
            businessConfig.prefix = document.getElementById('cfgPrefix').value.trim() || 'COT-';
            businessConfig.saleNextSeq = parseInt(document.getElementById('cfgSaleNextSeq').value) || 1;
            businessConfig.salePrefix = document.getElementById('cfgSalePrefix').value.trim() || 'NV-';
            businessConfig.logo = tempLogoBase64;

            localStorage.setItem(STORAGE_KEY, JSON.stringify(businessConfig));
            sincronizarColeccionNube('businessConfig', businessConfig);
            aplicarConfiguracionUI();
            actualizarNumeroCotizacionUI();
            actualizarNumeroVentaUI();
            mostrarToast('Configuración de Mi Negocio guardada', 'success');
        }

        function nuevaCotizacion() {
            businessConfig.nextSeq += 1;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(businessConfig));
            actualizarNumeroCotizacionUI();

            document.getElementById('clientName').value = '';
            document.getElementById('clientNit').value = '';
            document.getElementById('clientPhone').value = '';
            const delEl = document.getElementById('quoteDeliveryTime');
            if (delEl) delEl.value = '3 días';
            document.getElementById('discountInput').value = '0';
            establecerFechaHoy();

            const tbody = document.getElementById('itemsTableBody');
            tbody.innerHTML = '';
            agregarFila('quote');
            agregarFila('quote');
            calcularTotales('quote');
            validarDisponibilidadDocumento('quote');
            mostrarToast(`Cotización ${document.getElementById('quoteNumber').value} lista`, 'success');
        }

        function exportarCSV() {
            const headers = ['Nombre / Detalle', 'Marca', 'Modelo', 'Color', 'Unidad', 'Precio Unitario', 'Stock', 'Disponibilidad', 'Estado'];
            const rows = productsDB.map(p => [
                `"${p.detail.replace(/"/g, '""')}"`,
                `"${p.brand.replace(/"/g, '""')}"`,
                `"${p.model.replace(/"/g, '""')}"`,
                `"${p.color.replace(/"/g, '""')}"`,
                `"${p.unit.replace(/"/g, '""')}"`,
                p.price,
                p.stock,
                `"${p.availability}"`,
                `"${p.availability === 'A Pedido' ? p.deliveryStatus : 'No aplica'}"`
            ]);
            descargarBlob('\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n'), `inventario_msconfig_${new Date().toISOString().slice(0,10)}.csv`, 'text/csv;charset=utf-8;');
            mostrarToast('Inventario CSV descargado', 'success');
        }

        function exportarVentasCSV() {
            const headers = ['Nro Venta', 'Fecha', 'Cliente', 'NIT/CI', 'Pago', 'Subtotal', 'Descuento', 'Total', 'Estado', 'Detalle'];
            const rows = salesHistory.map(s => [
                `"${s.number}"`, `"${s.date}"`, `"${s.clientName.replace(/"/g, '""')}"`, `"${s.clientNit}"`,
                `"${s.paymentMethod || 'Efectivo'}"`, s.subtotal, s.discount, s.total, `"${s.status}"`,
                `"${s.items.map(i => `${i.qty}x ${i.detail} (${i.brand} ${i.model})`).join(' | ').replace(/"/g, '""')}"`
            ]);
            descargarBlob('\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n'), `ventas_msconfig_${new Date().toISOString().slice(0,10)}.csv`, 'text/csv;charset=utf-8;');
            mostrarToast('Ventas CSV descargado', 'success');
        }

        function importarJSON(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const imported = JSON.parse(e.target.result);
                    if (Array.isArray(imported)) {
                        productsDB = imported.map(normalizarProducto);
                        guardarProductosDB();
                    } else if (imported && typeof imported === 'object') {
                        if (Array.isArray(imported.usersDB)) {
                            usersDB = imported.usersDB;
                            cargarUsuariosDB();
                            renderizarUsuariosDB();
                        }
                        if (Array.isArray(imported.productsDB)) {
                            productsDB = imported.productsDB.map(normalizarProducto);
                            guardarProductosDB();
                        }
                        if (Array.isArray(imported.quotesHistory)) {
                            quotesHistory = imported.quotesHistory;
                            guardarHistorialCotizaciones();
                        }
                        if (Array.isArray(imported.serviceQuotesHistory)) {
                            serviceQuotesHistory = imported.serviceQuotesHistory;
                            guardarHistorialCotizacionesServicios();
                        }
                        if (Array.isArray(imported.salesHistory)) {
                            salesHistory = imported.salesHistory;
                            guardarHistorialVentas();
                        }
                        if (imported.businessConfig) {
                            businessConfig = { ...businessConfig, ...imported.businessConfig };
                            localStorage.setItem(STORAGE_KEY, JSON.stringify(businessConfig));
                            aplicarConfiguracionUI();
                            actualizarNumeroCotizacionUI();
                            actualizarNumeroVentaUI();
                        }
                    }
                    renderizarInventario();
                    renderizarHistorialCotizaciones();
                    renderizarHistorialCotizacionesServicios();
                    renderizarHistorialVentas();
                    renderizarReporteCaja();
                    mostrarToast('Base de datos, usuarios, cotizaciones y ventas restauradas correctamente', 'success');
                } catch (err) {
                    mostrarToast('Error al leer el archivo JSON', 'error');
                }
                event.target.value = '';
            };
            reader.readAsText(file);
        }

        // =========================================================
        // GENERADOR Y DESCARGA DE ARCHIVOS WEB LOCALES
        // =========================================================
        function descargarBlob(contenido, nombreArchivo, tipoMime) {
            const blob = new Blob([contenido], { type: tipoMime });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = nombreArchivo;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 500);
        }

        function descargarArchivoIndividual(fileName) {
            if (fileName === 'styles.css') {
                const cssText = document.getElementById('appCustomStyles').textContent.trim();
                descargarBlob(cssText, 'styles.css', 'text/css;charset=utf-8');
                mostrarToast('Archivo styles.css descargado', 'success');
                return;
            }
            if (fileName === 'app.js') {
                const jsText = document.getElementById('appMainScript').textContent.trim();
                descargarBlob(jsText, 'app.js', 'application/javascript;charset=utf-8');
                mostrarToast('Archivo app.js descargado', 'success');
                return;
            }
            if (fileName === 'database_seed.json') {
                const seedObj = {
                    system: 'MSCONFIG Local Web System',
                    exportedAt: new Date().toISOString(),
                    usersDB,
                    businessConfig,
                    productsDB,
                    quotesHistory,
                    serviceQuotesHistory,
                    salesHistory
                };
                descargarBlob(JSON.stringify(seedObj, null, 2), 'database_seed.json', 'application/json;charset=utf-8');
                mostrarToast('Archivo database_seed.json (con usuario admin) descargado', 'success');
                return;
            }
            if (fileName === 'index.html') {
                const cloneDoc = document.documentElement.cloneNode(true);
                const styleTag = cloneDoc.querySelector('#appCustomStyles');
                const scriptTag = cloneDoc.querySelector('#appMainScript');
                const fbDefaultTag = cloneDoc.querySelector('#firebaseDefaultConfigScript');
                const savedFb = obtenerConfigFirebaseGuardada();
                if (fbDefaultTag && savedFb) {
                    fbDefaultTag.textContent = `window.DEFAULT_FIREBASE_CONFIG = ${JSON.stringify(savedFb)};`;
                }
                if (styleTag) {
                    const linkCss = document.createElement('link');
                    linkCss.rel = 'stylesheet';
                    linkCss.href = 'styles.css';
                    styleTag.replaceWith(linkCss);
                }
                if (scriptTag) {
                    const extScript = document.createElement('script');
                    extScript.src = 'app.js';
                    scriptTag.replaceWith(extScript);
                }
                const fullHtml = '<!DOCTYPE html>\n' + cloneDoc.outerHTML;
                descargarBlob(fullHtml, 'index.html', 'text/html;charset=utf-8');
                mostrarToast('Archivo index.html descargado', 'success');
            }
        }

        function descargarTodosLosArchivosLocales() {
            const files = ['index.html', 'styles.css', 'app.js', 'database_seed.json'];
            files.forEach((f, idx) => {
                setTimeout(() => descargarArchivoIndividual(f), idx * 350);
            });
            mostrarToast('Descargando los 4 archivos locales (index.html, styles.css, app.js, database_seed.json)...', 'success');
        }

        function formatearMoneda(valor, incluirSimbolo) {
            const formateado = valor.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            return incluirSimbolo ? `${businessConfig.currency} ${formateado}` : formateado;
        }

        function mostrarToast(mensaje, tipo = 'info') {
            // Notificaciones flotantes desactivadas a solicitud del usuario
            return;
        }

        function mostrarAlertaExito(titulo, mensaje = '') {
            const modal = document.getElementById('successAlertModal');
            const titleEl = document.getElementById('successAlertTitle');
            const msgEl = document.getElementById('successAlertMessage');
            if (!modal || !titleEl || !msgEl) return;
            titleEl.textContent = titulo;
            msgEl.textContent = mensaje;
            modal.classList.remove('hidden');
            lucide.createIcons();
        }

        function cerrarAlertaExito() {
            const modal = document.getElementById('successAlertModal');
            if (modal) modal.classList.add('hidden');
        }

        function filtrarBuscadorServicios() {
            const input = document.getElementById('serviceProductSearch');
            const dropdown = document.getElementById('serviceSearchDropdown');
            if (!input || !dropdown) return;

            const matches = filtrarProductosPorQueryYEstado(input.value, 'ALL').slice(0, 15);
            if (matches.length === 0) {
                dropdown.innerHTML = `<div class="p-3.5 text-xs text-slate-500 text-center">No hay ítems en la Base de Datos que coincidan con tu búsqueda.</div>`;
            } else {
                dropdown.innerHTML = matches.map(p =>
                    renderizarTarjetaOpcionBD(p, `agregarProductoAServicios('${p.id}')`, 'blue')
                ).join('');
            }
            dropdown.classList.remove('hidden');
        }

        function agregarProductoAServicios(productId) {
            const prod = productsDB.find(p => p.id === productId);
            if (!prod) return;

            const rows = Array.from(document.querySelectorAll('#serviceItemsTableBody tr'));
            const existingRow = rows.find(tr => tr.dataset.productId === prod.id);

            if (existingRow) {
                const qtyInput = existingRow.querySelector('.item-qty');
                qtyInput.value = (parseFloat(qtyInput.value) || 0) + 1;
                calcularFilaServicio(qtyInput);
            } else {
                let emptyRow = rows.find(tr => {
                    const d = tr.querySelector('.item-detail').value.trim();
                    const pr = parseFloat(tr.querySelector('.item-price').value) || 0;
                    return d === '' && pr === 0;
                });
                if (!emptyRow) emptyRow = agregarFilaServicio();
                rellenarFilaServicioConProducto(emptyRow, prod.id);
            }

            document.getElementById('serviceSearchDropdown').classList.add('hidden');
            document.getElementById('serviceProductSearch').value = '';
        }

        function rellenarFilaServicioConProducto(tr, productId) {
            const prod = productsDB.find(p => p.id === productId);
            if (!prod || !tr) return;

            const fullDesc = [prod.detail, prod.brand, prod.model].filter(Boolean).join(' - ');
            tr.dataset.productId = prod.id;
            tr.querySelector('.item-detail').value = fullDesc;
            tr.querySelector('.item-qty').value = 1;
            tr.querySelector('.item-price').value = prod.price.toFixed(2);
            calcularFilaServicio(tr.querySelector('.item-qty'));
            mostrarToast(`Servicio/Ítem agregado: ${prod.detail}`, 'success');
        }

        function agregarFilaServicio() {
            const tbody = document.getElementById('serviceItemsTableBody');
            if (!tbody) return null;
            const tr = document.createElement('tr');
            tr.className = 'hover:bg-indigo-50/40 transition';

            tr.innerHTML = `
                <td class="py-2 px-3 text-center font-bold text-slate-500 row-number">1</td>
                <td class="py-1.5 px-2">
                    <input type="text" placeholder="Escribe servicio o producto (ej. Mantenimiento preventivo)..." onfocus="abrirInlineAutocomplete(this, 'serviceQuote')" oninput="abrirInlineAutocomplete(this, 'serviceQuote')" class="item-detail w-full px-2.5 py-1.5 font-medium text-slate-900 bg-transparent border border-transparent hover:border-slate-300 focus:border-indigo-500 focus:bg-white rounded-lg focus:outline-none">
                </td>
                <td class="py-1.5 px-2">
                    <input type="number" value="1" min="0" step="any" oninput="calcularFilaServicio(this)" class="item-qty w-full text-right px-2 py-1.5 font-semibold text-slate-800 bg-transparent border border-transparent hover:border-slate-300 focus:border-indigo-500 focus:bg-white rounded-lg focus:outline-none">
                </td>
                <td class="py-1.5 px-2">
                    <input type="number" value="0.00" min="0" step="0.01" oninput="calcularFilaServicio(this)" class="item-price w-full text-right px-2 py-1.5 font-semibold text-slate-800 bg-transparent border border-transparent hover:border-slate-300 focus:border-indigo-500 focus:bg-white rounded-lg focus:outline-none">
                </td>
                <td class="py-2 px-3 text-right font-extrabold text-slate-900 item-total">0.00</td>
                <td class="no-print py-1.5 px-1.5 text-center">
                    <button type="button" onclick="eliminarFilaServicio(this)" title="Eliminar fila" class="text-slate-400 hover:text-red-600 p-1 rounded transition">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </td>
            `;

            tbody.appendChild(tr);
            renumerarFilasServicio();
            lucide.createIcons();
            return tr;
        }

        function eliminarFilaServicio(btn) {
            const tbody = document.getElementById('serviceItemsTableBody');
            if (tbody.children.length <= 1) {
                mostrarToast('Debe existir al menos una fila en la cotización de servicios', 'info');
                return;
            }
            btn.closest('tr').remove();
            renumerarFilasServicio();
            calcularTotalesServicios();
        }

        function renumerarFilasServicio() {
            document.querySelectorAll('#serviceItemsTableBody tr').forEach((row, idx) => {
                row.querySelector('.row-number').textContent = idx + 1;
            });
        }

        function calcularFilaServicio(input) {
            const tr = input.closest('tr');
            const qty = parseFloat(tr.querySelector('.item-qty').value) || 0;
            const price = parseFloat(tr.querySelector('.item-price').value) || 0;
            tr.querySelector('.item-total').textContent = formatearMoneda(qty * price, false);
            calcularTotalesServicios();
        }

        function calcularTotalesServicios() {
            let subtotal = 0;
            document.querySelectorAll('#serviceItemsTableBody tr').forEach(tr => {
                const qty = parseFloat(tr.querySelector('.item-qty').value) || 0;
                const price = parseFloat(tr.querySelector('.item-price').value) || 0;
                subtotal += qty * price;
            });

            const discountInput = document.getElementById('serviceDiscountInput');
            const discount = discountInput ? (parseFloat(discountInput.value) || 0) : 0;
            const grandTotal = Math.max(0, subtotal - discount);

            const elSub = document.getElementById('serviceDisplaySubtotal');
            const elGrand = document.getElementById('serviceDisplayGrandTotal');
            if (elSub) elSub.textContent = formatearMoneda(subtotal, true);
            if (elGrand) elGrand.textContent = formatearMoneda(grandTotal, true);
        }

        function guardarCotizacionServiciosEnHistorial(silencioso = false) {
            const clientName = document.getElementById('serviceClientName').value.trim();
            const clientNit = document.getElementById('serviceClientNit').value.trim();
            const clientPhone = document.getElementById('serviceClientPhone').value.trim();
            const quoteNum = document.getElementById('serviceQuoteNumber').value.trim() || formatearCorrelativo(businessConfig.prefix, businessConfig.nextSeq);
            const quoteDate = document.getElementById('serviceQuoteDate').value;
            const quoteValidity = document.getElementById('serviceQuoteValidity').value.trim() || '15 días';
            const quoteNotes = document.getElementById('serviceQuoteNotes').value.trim();

            const items = [];
            let subtotal = 0;

            document.querySelectorAll('#serviceItemsTableBody tr').forEach(tr => {
                const detail = tr.querySelector('.item-detail').value.trim();
                const qty = parseFloat(tr.querySelector('.item-qty').value) || 0;
                const price = parseFloat(tr.querySelector('.item-price').value) || 0;
                const prodId = tr.dataset.productId || '';

                if (detail !== '' || price > 0) {
                    const lineTotal = qty * price;
                    subtotal += lineTotal;
                    items.push({ productId: prodId, detail, brand: '', model: '', color: '', unit: 'Servicio', qty, price, total: lineTotal });
                }
            });

            if (items.length === 0) {
                if (!silencioso) mostrarToast('Agrega al menos un servicio o detalle antes de guardar', 'error');
                return false;
            }

            const discount = parseFloat(document.getElementById('serviceDiscountInput').value) || 0;
            const grandTotal = Math.max(0, subtotal - discount);

            const record = {
                id: 'quote_srv_' + Date.now(),
                quoteType: 'SERVICIOS',
                number: quoteNum,
                date: quoteDate,
                validity: quoteValidity,
                savedAt: new Date().toLocaleString('es-BO'),
                clientName: clientName || 'Cliente General',
                clientNit: clientNit || 'S/N',
                clientPhone,
                notes: quoteNotes,
                items,
                subtotal,
                discount,
                total: grandTotal,
                status: 'SERVICIOS'
            };

            const existingIdx = serviceQuotesHistory.findIndex(q => q.number === quoteNum);
            if (existingIdx !== -1) {
                record.id = serviceQuotesHistory[existingIdx].id;
                serviceQuotesHistory[existingIdx] = record;
            } else {
                serviceQuotesHistory.unshift(record);
            }

            guardarHistorialCotizacionesServicios();
            renderizarHistorialCotizacionesServicios();

            if (!silencioso) {
                mostrarToast(`Cotización de Servicios ${quoteNum} guardada en el historial`, 'success');
                mostrarAlertaExito('Guardado con éxito', `Cotización de Servicios ${quoteNum} guardada en el historial.`);
            }
            return true;
        }

        function cargarHistorialCotizacionesServicios() {
            try {
                const saved = localStorage.getItem(SERVICE_QUOTES_STORAGE_KEY);
                if (saved) serviceQuotesHistory = JSON.parse(saved) || [];
            } catch (e) {
                serviceQuotesHistory = [];
            }
            actualizarBadgeCotizacionesServicios();
        }

        function guardarHistorialCotizacionesServicios() {
            localStorage.setItem(SERVICE_QUOTES_STORAGE_KEY, JSON.stringify(serviceQuotesHistory));
            actualizarBadgeCotizacionesServicios();
            sincronizarColeccionNube('serviceQuotesHistory', serviceQuotesHistory);
        }

        function actualizarBadgeCotizacionesServicios() {
            const badge = document.getElementById('serviceQuotesHistoryTotalBadge');
            if (badge) badge.textContent = serviceQuotesHistory.length;
        }

        function toggleHistorialCotizacionesServicios() {
            const panel = document.getElementById('serviceQuotesHistoryPanel');
            const label = document.getElementById('toggleServiceQuotesHistoryLabel');
            serviceQuotesHistoryVisible = !serviceQuotesHistoryVisible;
            panel.classList.toggle('hidden', !serviceQuotesHistoryVisible);
            label.textContent = serviceQuotesHistoryVisible ? 'Ocultar' : 'Mostrar';
        }

        function renderizarHistorialCotizacionesServicios() {
            const tbody = document.getElementById('serviceQuotesHistoryTableBody');
            if (!tbody) return;

            const query = (document.getElementById('serviceQuoteHistorySearch')?.value || '').toLowerCase().trim();
            const filtered = serviceQuotesHistory.filter(q => {
                if (!query) return true;
                const itemsTxt = (q.items || []).map(i => i.detail).join(' ');
                return `${q.number} ${q.date} ${q.clientName} ${q.clientNit} ${itemsTxt}`.toLowerCase().includes(query);
            });

            if (filtered.length === 0) {
                tbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-slate-400">Aún no hay cotizaciones de servicios guardadas en el historial.</td></tr>`;
                return;
            }

            tbody.innerHTML = filtered.map(q => {
                const summary = (q.items || []).map(i => `${i.qty}x ${i.detail}`).join(', ');
                return `
                    <tr class="hover:bg-indigo-50/40 transition">
                        <td class="py-2.5 px-3 font-extrabold text-indigo-700">${escapeHtml(q.number)}</td>
                        <td class="py-2.5 px-3 text-slate-600 text-xs">
                            <span class="font-semibold block">${escapeHtml(q.date)}</span>
                            <span class="text-[10px] text-slate-400">Validez: ${escapeHtml(q.validity || '15 días')}</span>
                        </td>
                        <td class="py-2.5 px-3">
                            <span class="font-semibold text-slate-800 block">${escapeHtml(q.clientName)}</span>
                            <span class="text-[11px] text-slate-500">NIT/CI: ${escapeHtml(q.clientNit)}</span>
                        </td>
                        <td class="py-2.5 px-3 text-xs text-slate-600 max-w-xs truncate" title="${escapeHtml(summary)}">${escapeHtml(summary)}</td>
                        <td class="py-2.5 px-3 text-right font-extrabold text-slate-900">${formatearMoneda(q.total, true)}</td>
                        <td class="py-2.5 px-3">
                            <div class="flex items-center justify-center gap-1">
                                <button type="button" onclick="verDocumentoPDFHistorial('serviceQuote', '${q.id}')" title="Ver / Descargar en PDF vertical centrado sin volver a imprimir" class="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition"><i data-lucide="file-text" class="w-3.5 h-3.5"></i><span>PDF</span></button>
                                <button type="button" onclick="cargarCotizacionServicioGuardada('${q.id}')" title="Editar en formulario" class="p-1.5 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><i data-lucide="eye" class="w-4 h-4"></i></button>
                                <button type="button" onclick="eliminarCotizacionServicioGuardada('${q.id}')" title="Eliminar del historial" class="p-1.5 text-slate-400 hover:text-red-600 rounded-lg"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

            lucide.createIcons();
        }

        function cargarCotizacionServicioGuardada(quoteId) {
            const q = serviceQuotesHistory.find(item => item.id === quoteId);
            if (!q) return;

            cambiarPestana('serviceQuote');
            document.getElementById('serviceQuoteNumber').value = q.number;
            document.getElementById('serviceQuoteDate').value = q.date;
            document.getElementById('serviceQuoteValidity').value = q.validity || '15 días';
            document.getElementById('serviceClientName').value = q.clientName;
            document.getElementById('serviceClientNit').value = q.clientNit;
            document.getElementById('serviceClientPhone').value = q.clientPhone || '';
            document.getElementById('serviceQuoteNotes').value = q.notes || '';
            document.getElementById('serviceDiscountInput').value = q.discount || 0;

            const srvTbody = document.getElementById('serviceItemsTableBody');
            srvTbody.innerHTML = '';
            (q.items || []).forEach(it => {
                const tr = agregarFilaServicio();
                if (it.productId) tr.dataset.productId = it.productId;
                tr.querySelector('.item-detail').value = it.detail || '';
                tr.querySelector('.item-qty').value = it.qty;
                tr.querySelector('.item-price').value = (parseFloat(it.price) || 0).toFixed(2);
                calcularFilaServicio(tr.querySelector('.item-qty'));
            });
            window.scrollTo({ top: 0, behavior: 'smooth' });
            mostrarToast(`Cotización de Servicios ${q.number} cargada en el formulario`, 'info');
        }

        function eliminarCotizacionServicioGuardada(quoteId) {
            pedirConfirmacion(
                'Eliminar Cotización de Servicios',
                '¿Deseas eliminar este registro del historial de cotizaciones de servicios?',
                () => {
                    serviceQuotesHistory = serviceQuotesHistory.filter(q => q.id !== quoteId);
                    guardarHistorialCotizacionesServicios();
                    renderizarHistorialCotizacionesServicios();
                    mostrarToast('Registro eliminado', 'info');
                }
            );
        }

        function exportarCotizacionesServiciosCSV() {
            const headers = ['Nro Cotizacion', 'Fecha', 'Validez', 'Cliente', 'NIT/CI', 'Celular', 'Subtotal', 'Descuento', 'Total', 'Servicios Cotizados'];
            const rows = serviceQuotesHistory.map(q => [
                `"${q.number}"`,
                `"${q.date}"`,
                `"${q.validity || '15 días'}"`,
                `"${(q.clientName || '').replace(/"/g, '""')}"`,
                `"${q.clientNit || ''}"`,
                `"${q.clientPhone || ''}"`,
                q.subtotal,
                q.discount,
                q.total,
                `"${(q.items || []).map(i => `${i.qty}x ${i.detail}`).join(' | ').replace(/"/g, '""')}"`
            ]);
            descargarBlob('\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n'), `cotizaciones_servicios_msconfig_${new Date().toISOString().slice(0,10)}.csv`, 'text/csv;charset=utf-8;');
            mostrarToast('Historial de Cotizaciones de Servicios CSV descargado', 'success');
        }

        function nuevaCotizacionServicios() {
            businessConfig.nextSeq += 1;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(businessConfig));
            actualizarNumeroCotizacionUI();

            document.getElementById('serviceClientName').value = '';
            document.getElementById('serviceClientNit').value = '';
            document.getElementById('serviceClientPhone').value = '';
            document.getElementById('serviceDiscountInput').value = '0';
            establecerFechaHoy();

            const tbody = document.getElementById('serviceItemsTableBody');
            tbody.innerHTML = '';
            agregarFilaServicio();
            agregarFilaServicio();
            calcularTotalesServicios();
            mostrarToast(`Cotización de Servicios ${document.getElementById('serviceQuoteNumber').value} lista`, 'success');
        }

        function imprimirCotizacionServicios() {
            aplicarFormatoImpresionMediaCarta('vertical');
            guardarCotizacionServiciosEnHistorial(true);
            const clientName = document.getElementById('serviceClientName').value.trim();
            const originalTitle = document.title;
            const quoteNum = document.getElementById('serviceQuoteNumber').value || 'Cotizacion_Servicios';
            document.title = `${quoteNum}_Servicios_${clientName || 'Cliente'}`;

            window.print();
            document.title = originalTitle;

            businessConfig.nextSeq += 1;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(businessConfig));
            setTimeout(() => {
                actualizarNumeroCotizacionUI();
                mostrarToast(`Cotización ${quoteNum} respaldada. Siguiente: ${document.getElementById('serviceQuoteNumber').value}`, 'success');
            }, 400);
        }

        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = String(text ?? '');
            return div.innerHTML;
        }

        // =========================================================
        // MOTOR DE SINCRONIZACIÓN AUTOMÁTICA CON FIREBASE FIRESTORE
        // =========================================================
        let cloudSyncState = {
            connected: false,
            db: null,
            fs: null,
            unsubscribe: null,
            isApplyingRemote: false
        };

        function obtenerConfigFirebaseGuardada() {
            try {
                const raw = localStorage.getItem(FIREBASE_CFG_STORAGE_KEY);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && parsed.apiKey && parsed.projectId) return parsed;
                }
            } catch (e) {}
            if (window.DEFAULT_FIREBASE_CONFIG && window.DEFAULT_FIREBASE_CONFIG.apiKey) {
                return window.DEFAULT_FIREBASE_CONFIG;
            }
            return null;
        }

        function parsearBloqueFirebaseConfig(texto) {
            const clean = String(texto || '').trim();
            if (!clean) return null;

            const keys = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId', 'measurementId'];
            const result = {};
            keys.forEach(k => {
                const regex = new RegExp(`["']?${k}["']?\\s*:\\s*["']([^"']+)["']`);
                const match = clean.match(regex);
                if (match && match[1]) result[k] = match[1].trim();
            });

            if (result.apiKey && result.projectId) return result;

            try {
                const parsed = JSON.parse(clean);
                if (parsed && parsed.apiKey && parsed.projectId) return parsed;
            } catch (e) {}

            return null;
        }

        function cargarFormularioFirebaseUI() {
            const cfg = obtenerConfigFirebaseGuardada();
            const textarea = document.getElementById('firebaseConfigInput');
            if (textarea && cfg) {
                textarea.value = JSON.stringify(cfg, null, 2);
            }
            actualizarEstadoVisualNube(
                cloudSyncState.connected ? 'connected' : (cfg ? 'connecting' : 'disconnected'),
                cfg ? `Conectado a ${cfg.projectId}` : 'Sin configurar'
            );
        }

        function actualizarEstadoVisualNube(status, texto) {
            const dot = document.getElementById('cloudStatusDot');
            const badge = document.getElementById('cloudConnectionBadge');
            if (dot) {
                dot.className = status === 'connected'
                    ? 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse'
                    : status === 'error'
                        ? 'w-2 h-2 rounded-full bg-rose-500'
                        : 'w-2 h-2 rounded-full bg-slate-500';
            }
            if (badge) {
                badge.textContent = `Estado: ${texto}`;
                badge.className = status === 'connected'
                    ? 'px-4 py-2.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-xs font-bold text-emerald-300 shrink-0 text-center'
                    : status === 'error'
                        ? 'px-4 py-2.5 rounded-2xl bg-rose-500/20 border border-rose-400/40 text-xs font-bold text-rose-300 shrink-0 text-center'
                        : 'px-4 py-2.5 rounded-2xl bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 shrink-0 text-center';
            }
        }

        function guardarYConectarFirebase() {
            const rawText = document.getElementById('firebaseConfigInput')?.value || '';
            const cfg = parsearBloqueFirebaseConfig(rawText);
            if (!cfg) {
                mostrarToast('No se detectó un firebaseConfig válido (asegúrate de incluir apiKey y projectId)', 'error');
                return;
            }
            localStorage.setItem(FIREBASE_CFG_STORAGE_KEY, JSON.stringify(cfg));
            inicializarConexionFirebaseNube(true);
        }

        function desconectarFirebaseNube() {
            if (cloudSyncState.unsubscribe) {
                cloudSyncState.unsubscribe();
                cloudSyncState.unsubscribe = null;
            }
            localStorage.removeItem(FIREBASE_CFG_STORAGE_KEY);
            window.DEFAULT_FIREBASE_CONFIG = null;
            cloudSyncState.connected = false;
            cloudSyncState.db = null;
            const textarea = document.getElementById('firebaseConfigInput');
            if (textarea) textarea.value = '';
            actualizarEstadoVisualNube('disconnected', 'Desconectado');
            mostrarToast('Configuración de Firebase eliminada de este navegador', 'info');
        }

        async function inicializarConexionFirebaseNube(notificar = false) {
            const cfg = obtenerConfigFirebaseGuardada();
            if (!cfg) {
                actualizarEstadoVisualNube('disconnected', 'Sin configurar');
                return;
            }

            actualizarEstadoVisualNube('connecting', `Conectando a ${cfg.projectId}...`);

            try {
                const appMod = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js');
                const fsMod = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js');

                const appName = 'msconfig_cloud_' + cfg.projectId;
                const existingApp = appMod.getApps().find(a => a.name === appName);
                const fbApp = existingApp || appMod.initializeApp(cfg, appName);
                const db = fsMod.getFirestore(fbApp);

                cloudSyncState.db = db;
                cloudSyncState.fs = fsMod;

                const mainDocRef = fsMod.doc(db, 'msconfig_sistema', 'base_datos_principal');

                if (cloudSyncState.unsubscribe) {
                    cloudSyncState.unsubscribe();
                }

                cloudSyncState.unsubscribe = fsMod.onSnapshot(
                    mainDocRef,
                    (snap) => {
                        cloudSyncState.connected = true;
                        actualizarEstadoVisualNube('connected', `Sincronizado (${cfg.projectId})`);

                        if (!snap.exists()) {
                            forzarSubidaCompletaANube(true);
                            return;
                        }

                        const remote = snap.data() || {};
                        cloudSyncState.isApplyingRemote = true;
                        try {
                            if (Array.isArray(remote.usersDB) && remote.usersDB.length > 0) {
                                usersDB = remote.usersDB;
                                localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(usersDB));
                                renderizarUsuariosDB();
                            }
                            if (Array.isArray(remote.productsDB)) {
                                productsDB = remote.productsDB.map(normalizarProducto);
                                localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsDB));
                                actualizarEstadisticasInventario();
                                renderizarInventario();
                            }
                            if (Array.isArray(remote.quotesHistory)) {
                                quotesHistory = remote.quotesHistory;
                                localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(quotesHistory));
                                actualizarBadgeCotizaciones();
                                renderizarHistorialCotizaciones();
                            }
                            if (Array.isArray(remote.serviceQuotesHistory)) {
                                serviceQuotesHistory = remote.serviceQuotesHistory;
                                localStorage.setItem(SERVICE_QUOTES_STORAGE_KEY, JSON.stringify(serviceQuotesHistory));
                                actualizarBadgeCotizacionesServicios();
                                renderizarHistorialCotizacionesServicios();
                            }
                            if (Array.isArray(remote.salesHistory)) {
                                salesHistory = remote.salesHistory;
                                localStorage.setItem(SALES_STORAGE_KEY, JSON.stringify(salesHistory));
                                actualizarBadgesVentas();
                                renderizarHistorialVentas();
                                renderizarReporteCaja();
                            }
                            if (remote.businessConfig && typeof remote.businessConfig === 'object') {
                                businessConfig = { ...businessConfig, ...remote.businessConfig };
                                localStorage.setItem(STORAGE_KEY, JSON.stringify(businessConfig));
                                aplicarConfiguracionUI();
                                actualizarNumeroCotizacionUI();
                                actualizarNumeroVentaUI();
                            }
                        } finally {
                            cloudSyncState.isApplyingRemote = false;
                        }
                    },
                    (err) => {
                        cloudSyncState.connected = false;
                        actualizarEstadoVisualNube('error', 'Error de permisos o conexión');
                        if (notificar) {
                            mostrarToast('No se pudo conectar a Firestore. Verifica las reglas en modo de prueba.', 'error');
                        }
                    }
                );

                if (notificar) {
                    mostrarToast(`Conectado en tiempo real con Firebase (${cfg.projectId})`, 'success');
                }
            } catch (error) {
                cloudSyncState.connected = false;
                actualizarEstadoVisualNube('error', 'Error de configuración');
                if (notificar) {
                    mostrarToast('Error al inicializar Firebase: ' + (error.message || error), 'error');
                }
            }
        }

        async function sincronizarColeccionNube(campo, valor) {
            if (cloudSyncState.isApplyingRemote) return;
            if (!cloudSyncState.connected || !cloudSyncState.db || !cloudSyncState.fs) return;

            try {
                const { doc, setDoc } = cloudSyncState.fs;
                const mainDocRef = doc(cloudSyncState.db, 'msconfig_sistema', 'base_datos_principal');
                await setDoc(mainDocRef, {
                    [campo]: valor,
                    updatedAt: new Date().toISOString()
                }, { merge: true });
            } catch (e) {
                console.warn('Error al sincronizar campo con Firebase:', campo, e);
            }
        }

        async function forzarSubidaCompletaANube(silencioso = false) {
            if (!cloudSyncState.db || !cloudSyncState.fs) {
                mostrarToast('Primero guarda y conecta tu firebaseConfig arriba', 'error');
                return;
            }
            try {
                const { doc, setDoc } = cloudSyncState.fs;
                const mainDocRef = doc(cloudSyncState.db, 'msconfig_sistema', 'base_datos_principal');
                await setDoc(mainDocRef, {
                    usersDB,
                    businessConfig,
                    productsDB,
                    quotesHistory,
                    serviceQuotesHistory,
                    salesHistory,
                    updatedAt: new Date().toISOString()
                }, { merge: true });

                if (!silencioso) {
                    mostrarToast('Todos tus productos, cotizaciones y ventas ya están en Firebase', 'success');
                }
            } catch (e) {
                mostrarToast('Error al subir datos a Firebase: ' + (e.message || e), 'error');
            }
        }