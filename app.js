const seedData = {
            productsDB: [
                { id: "prod_1", detail: "Antivirus Kaspersky Next EDR Foundations 1 año", brand: "Kaspersky", model: "EDR Foundations", color: "Digital", unit: "Licencia", qty: 1, price: 220, stock: 10, availability: "En Stock", orderStatus: "N/A (En Stock)" },
                { id: "prod_2", detail: "Drump para impresora", brand: "Genérico", model: "CF219A / 19A", color: "Negro", unit: "Pza.", qty: 1, price: 320, stock: 4, availability: "En Stock", orderStatus: "N/A (En Stock)" },
                { id: "prod_3", detail: "Bolsa de 100 conectores RJ45 cat 5", brand: "AMP / Satra", model: "Cat 5e", color: "Transparente", unit: "Bolsa", qty: 1, price: 65, stock: 8, availability: "En Stock", orderStatus: "N/A (En Stock)" },
                { id: "prod_4", detail: "Discos DVD-R en blanco", brand: "Princo / Verbatim", model: "4.7GB", color: "Plateado", unit: "Unidad", qty: 1, price: 5, stock: 50, availability: "En Stock", orderStatus: "N/A (En Stock)" },
                { id: "prod_5", detail: "Discos CD-R en blanco", brand: "Princo / Verbatim", model: "700MB", color: "Plateado", unit: "Unidad", qty: 1, price: 4, stock: 50, availability: "En Stock", orderStatus: "N/A (En Stock)" }
            ],
            quotesHistory: [
                {
                    id: "quote_1",
                    number: "COT-0001",
                    date: "2026-12-15",
                    savedAt: "15/12/2026, 2:50:10 p. m.",
                    clientName: "Vias Bolivia",
                    clientNit: "144796029",
                    total: 1123,
                    items: [
                        { qty: 1, detail: "Antivirus Kaspersky Next EDR Foundations 1 año" },
                        { qty: 1, detail: "Drump para impresora" }
                    ]
                }
            ],
            serviceQuotesHistory: [],
            salesHistory: [
                {
                    id: "sale_1797361788630",
                    number: "NV-0001",
                    date: "2026-12-15",
                    createdAt: "15/12/2026, 3:09:48 p. m.",
                    clientName: "Vias Bolivia",
                    clientNit: "144796029",
                    paymentMethod: "QR / Transferencia",
                    total: 1123,
                    status: "ACTIVA",
                    discount: 0,
                    items: [
                        { qty: 1, detail: "Antivirus Kaspersky Next EDR Foundations 1 año" },
                        { qty: 1, detail: "Drump para impresora" }
                    ]
                },
                {
                    id: "sale_1797361578478",
                    number: "NV-0001",
                    date: "2026-12-15",
                    createdAt: "15/12/2026, 3:06:18 p. m.",
                    clientName: "Vias Bolivia",
                    clientNit: "144796029",
                    paymentMethod: "Efectivo",
                    total: 1123,
                    status: "ANULADA"
                },
                {
                    id: "sale_1797361394176",
                    number: "NV-0001",
                    date: "2026-12-15",
                    createdAt: "15/12/2026, 3:03:14 p. m.",
                    clientName: "Cliente General",
                    clientNit: "S/N",
                    paymentMethod: "Efectivo",
                    total: 1123,
                    status: "ANULADA"
                }
            ]
        };

        // Clientes extraídos de tu database_seed_3.json
        const clientesDemo = [
            { id: '1', name: 'Vias Bolivia', nit: '144796029', phone: '-', status: 'Al día' },
            { id: '2', name: 'Cliente General', nit: 'S/N', phone: '-', status: 'Al día' }
        ];

        // Estado interactivo de los 3 formularios (4 filas vacías en Cotización Productos como en la captura)
        const formItems = {
            quote: [
                { productId: '', detail: '', brand: '', model: '', color: '', unit: 'Unida', qty: 1, price: 0, stock: 'Manual', availability: '', status: '' },
                { productId: '', detail: '', brand: '', model: '', color: '', unit: 'Unida', qty: 1, price: 0, stock: 'Manual', availability: '', status: '' },
                { productId: '', detail: '', brand: '', model: '', color: '', unit: 'Unida', qty: 1, price: 0, stock: 'Manual', availability: '', status: '' },
                { productId: '', detail: '', brand: '', model: '', color: '', unit: 'Unida', qty: 1, price: 0, stock: 'Manual', availability: '', status: '' }
            ],
            serviceQuote: [
                { productId: '', detail: '', qty: 1, price: 0 },
                { productId: '', detail: '', qty: 1, price: 0 },
                { productId: '', detail: '', qty: 1, price: 0 },
                { productId: '', detail: '', qty: 1, price: 0 }
            ],
            sale: [
                { productId: '', detail: '', brand: '', model: '', color: '', unit: 'Unida', qty: 1, price: 0, stock: 'Manual', availability: '', status: '' },
                { productId: '', detail: '', brand: '', model: '', color: '', unit: 'Unida', qty: 1, price: 0, stock: 'Manual', availability: '', status: '' }
            ]
        };

        function formatearBs(val) {
            return 'Bs. ' + Number(val || 0).toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }

        function mostrarSugerenciasProductoFila(target, idx, query) {
            const box = document.getElementById(`${target}-ac-${idx}`);
            if (!box) return;
            const q = (query || '').toLowerCase().trim();
            if (!q) {
                box.classList.add('hidden');
                box.innerHTML = '';
                return;
            }
            const matches = seedData.productsDB.filter(p =>
                `${p.detail} ${p.brand} ${p.model} ${p.color}`.toLowerCase().includes(q)
            );
            if (matches.length === 0) {
                box.innerHTML = `<div class="px-3 py-2 text-[11px] text-slate-400">Sin coincidencias en BD.</div>`;
            } else {
                box.innerHTML = matches.map(p => `
                    <button type="button" onmousedown="seleccionarProductoEnFila('${target}', ${idx}, '${p.id}')" class="w-full text-left px-3 py-2 hover:bg-blue-50 transition border-b border-slate-100 last:border-0">
                        <div class="font-bold text-xs text-slate-900">${p.detail}</div>
                        <div class="text-[10px] text-slate-500">${p.brand} • ${p.model} • ${p.color} • Stock: ${p.stock} ${p.unit} • <strong class="text-blue-700">${formatearBs(p.price)}</strong></div>
                    </button>
                `).join('');
            }
            box.classList.remove('hidden');
        }

        function seleccionarProductoEnFila(target, idx, productId) {
            const p = seedData.productsDB.find(x => x.id === productId);
            if (!p || !formItems[target][idx]) return;
            formItems[target][idx] = {
                productId: p.id,
                detail: p.detail,
                brand: p.brand || '-',
                model: p.model || '-',
                color: p.color || '-',
                unit: p.unit || 'Pza.',
                qty: formItems[target][idx].qty || 1,
                price: Number(p.price || 0),
                stock: Number(p.stock || 0),
                availability: p.availability || 'En Stock',
                status: Number(p.stock) > 0 ? 'Disponible' : 'Sin Stock'
            };
            renderizarTablaFormulario(target);
            mostrarMensaje(`"${p.detail}" cargado desde la Base de Datos.`);
        }

        function ocultarSugerenciasProductoFila(target, idx) {
            setTimeout(() => {
                const box = document.getElementById(`${target}-ac-${idx}`);
                if (box) box.classList.add('hidden');
            }, 150);
        }

        function poblarSelectorProductosVenta() {
            const sel = document.getElementById('saleQuickAddProduct');
            if (!sel) return;
            sel.innerHTML = `<option value="">+ Agregar producto desde Base de Datos...</option>` +
                seedData.productsDB.map(p => `<option value="${p.id}">${p.detail} (${p.brand}) — ${formatearBs(p.price)}</option>`).join('');
        }

        function renderizarResultadosBusqueda(target) {
            const input = document.getElementById(target + 'SearchInput');
            const box = document.getElementById(target + 'SearchResults');
            if (!input || !box) return;
            const q = input.value.toLowerCase().trim();
            if (!q) {
                box.classList.add('hidden');
                box.innerHTML = '';
                return;
            }
            const matches = seedData.productsDB.filter(p =>
                `${p.detail} ${p.brand} ${p.model} ${p.color}`.toLowerCase().includes(q)
            );
            if (matches.length === 0) {
                box.innerHTML = `<div class="col-span-full text-xs text-slate-500 p-2">No se encontraron productos en Base de Datos para "${q}".</div>`;
            } else {
                box.innerHTML = matches.map(p => `
                    <button type="button" onclick="jalarProductoDesdeSelect('${target}', '${p.id}'); document.getElementById('${target}SearchInput').value=''; document.getElementById('${target}SearchResults').classList.add('hidden');" class="text-left bg-white hover:bg-blue-50 border border-slate-200 rounded-lg p-2 transition">
                        <div class="font-bold text-xs text-slate-900 truncate">${p.detail}</div>
                        <div class="text-[11px] text-slate-500">${p.brand} • ${p.model} • Stock: ${p.stock} ${p.unit}</div>
                        <div class="text-xs font-extrabold text-blue-700 mt-0.5">${formatearBs(p.price)}</div>
                    </button>
                `).join('');
            }
            box.classList.remove('hidden');
        }

        function jalarProductoDesdeSelect(target, productId) {
            const p = seedData.productsDB.find(x => x.id === productId);
            if (!p) return;
            formItems[target].push({
                productId: p.id,
                detail: p.detail,
                brand: p.brand || '-',
                model: p.model || '-',
                color: p.color || '-',
                unit: p.unit || 'Pza.',
                qty: 1,
                price: Number(p.price || 0),
                stock: Number(p.stock || 0),
                availability: p.availability || 'En Stock',
                status: Number(p.stock) > 0 ? 'Disponible' : 'Sin Stock'
            });
            renderizarTablaFormulario(target);
            mostrarMensaje(`"${p.detail}" agregado y autollenado desde la Base de Datos.`);
        }

        function agregarFilaManual(target) {
            if (target === 'serviceQuote') {
                formItems.serviceQuote.push({ detail: '', qty: 1, price: 0 });
            } else {
                formItems[target].push({
                    productId: '',
                    detail: '',
                    brand: '-',
                    model: '-',
                    color: '-',
                    unit: target === 'sale' ? 'Serv.' : 'Pza.',
                    qty: 1,
                    price: 0,
                    stock: '-',
                    availability: 'Manual',
                    status: 'Activo'
                });
            }
            renderizarTablaFormulario(target);
        }

        function actualizarCampoItem(target, idx, field, value) {
            const item = formItems[target][idx];
            if (!item) return;
            if (field === 'qty' || field === 'price') {
                item[field] = parseFloat(value) || 0;
            } else {
                item[field] = value;
            }
            renderizarTablaFormulario(target, false);
        }

        function eliminarFilaItem(target, idx) {
            formItems[target].splice(idx, 1);
            renderizarTablaFormulario(target);
        }

        function renderizarTablaFormulario(target, rebuild = true) {
            const items = formItems[target];
            let total = 0;

            if (target === 'serviceQuote') {
                const tbody = document.getElementById('serviceQuoteItemsBody');
                if (tbody && rebuild) {
                    tbody.innerHTML = items.length === 0
                        ? `<tr><td colspan="6" class="py-5 text-center text-slate-400">Sin servicios agregados.</td></tr>`
                        : items.map((item, idx) => {
                            const sub = (Number(item.qty) || 0) * (Number(item.price) || 0);
                            total += sub;
                            return `
                                <tr class="hover:bg-indigo-50/40">
                                    <td class="py-2.5 px-2 text-center font-bold text-slate-700">${idx + 1}</td>
                                    <td class="py-2 px-3 relative">
                                        <input type="text" value="${(item.detail || '').replace(/"/g, '&quot;')}" oninput="actualizarCampoItem('serviceQuote', ${idx}, 'detail', this.value); mostrarSugerenciasProductoFila('serviceQuote', ${idx}, this.value);" onblur="ocultarSugerenciasProductoFila('serviceQuote', ${idx})" placeholder="Escribe servicio o producto (ej. Mantenimiento preventivo)..." class="w-full px-1.5 py-1 bg-transparent border-b border-transparent focus:border-indigo-500 focus:outline-none text-slate-800 placeholder:text-slate-400 font-medium">
                                        <div id="serviceQuote-ac-${idx}" class="hidden absolute left-0 right-0 top-full mt-0.5 bg-white border border-slate-300 rounded-xl shadow-xl z-50 max-h-48 overflow-y-auto"></div>
                                    </td>
                                    <td class="py-2 px-2"><input type="number" min="1" value="${item.qty}" oninput="actualizarCampoItem('serviceQuote', ${idx}, 'qty', this.value)" class="w-16 mx-auto block text-center px-1 py-1 bg-transparent border-b border-transparent focus:border-indigo-500 focus:outline-none font-bold text-slate-800"></td>
                                    <td class="py-2 px-2"><input type="number" min="0" step="0.01" value="${item.price}" oninput="actualizarCampoItem('serviceQuote', ${idx}, 'price', this.value)" class="w-24 ml-auto block text-right px-1 py-1 bg-transparent border-b border-transparent focus:border-indigo-500 focus:outline-none font-semibold text-slate-800"></td>
                                    <td class="py-2 px-3 text-right font-extrabold text-slate-900" id="serviceQuote-sub-${idx}">${Number(sub).toFixed(2)}</td>
                                    <td class="py-2 px-2 text-center"><button type="button" onclick="eliminarFilaItem('serviceQuote', ${idx})" class="text-slate-400 hover:text-rose-500 p-1 rounded-lg transition" title="Quitar fila"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button></td>
                                </tr>
                            `;
                        }).join('');
                    if (typeof lucide !== 'undefined') lucide.createIcons();
                } else {
                    items.forEach((item, idx) => {
                        const sub = (Number(item.qty) || 0) * (Number(item.price) || 0);
                        total += sub;
                        const subEl = document.getElementById(`serviceQuote-sub-${idx}`);
                        if (subEl) subEl.textContent = Number(sub).toFixed(2);
                    });
                }
                const disc = parseFloat(document.getElementById('serviceQuoteDiscountInput')?.value) || 0;
                const grand = Math.max(0, total - disc);
                const subDisplay = document.getElementById('serviceQuoteSubtotalDisplay');
                if (subDisplay) subDisplay.textContent = formatearBs(total);
                const totDisplay = document.getElementById('serviceQuoteTotalDisplay');
                if (totDisplay) totDisplay.textContent = formatearBs(grand);
                return;
            }

            const tbody = document.getElementById(target + 'ItemsBody');
            if (tbody && rebuild) {
                tbody.innerHTML = items.length === 0
                    ? `<tr><td colspan="11" class="py-5 text-center text-slate-400">Sin productos agregados.</td></tr>`
                    : items.map((item, idx) => {
                        const sub = (Number(item.qty) || 0) * (Number(item.price) || 0);
                        total += sub;
                        return `
                            <tr class="hover:bg-blue-50/40">
                                <td class="py-2.5 px-2 text-center font-bold text-slate-700">${idx + 1}</td>
                                <td class="py-2 px-2 relative">
                                    <input type="text" value="${(item.detail || '').replace(/"/g, '&quot;')}" oninput="actualizarCampoItem('${target}', ${idx}, 'detail', this.value); mostrarSugerenciasProductoFila('${target}', ${idx}, this.value);" onblur="ocultarSugerenciasProductoFila('${target}', ${idx})" placeholder="Escribe producto (ej. Kaspersky, Drump)..." class="w-full px-1.5 py-1 bg-transparent border-b border-transparent focus:border-blue-500 focus:outline-none text-slate-800 placeholder:text-slate-400 font-medium">
                                    <div id="${target}-ac-${idx}" class="hidden absolute left-0 right-0 top-full mt-0.5 bg-white border border-slate-300 rounded-xl shadow-xl z-50 max-h-48 overflow-y-auto"></div>
                                </td>
                                <td class="py-2 px-2"><input type="text" value="${(item.brand || '').replace(/"/g, '&quot;')}" oninput="actualizarCampoItem('${target}', ${idx}, 'brand', this.value)" class="w-full px-1 py-1 bg-transparent border-b border-transparent focus:border-blue-500 focus:outline-none text-slate-700"></td>
                                <td class="py-2 px-2"><input type="text" value="${(item.model || '').replace(/"/g, '&quot;')}" oninput="actualizarCampoItem('${target}', ${idx}, 'model', this.value)" class="w-full px-1 py-1 bg-transparent border-b border-transparent focus:border-blue-500 focus:outline-none text-slate-700"></td>
                                <td class="py-2 px-2"><input type="text" value="${(item.color || '').replace(/"/g, '&quot;')}" oninput="actualizarCampoItem('${target}', ${idx}, 'color', this.value)" class="w-full px-1 py-1 bg-transparent border-b border-transparent focus:border-blue-500 focus:outline-none text-slate-700"></td>
                                <td class="py-2 px-2 text-center"><input type="text" value="${(item.unit || '').replace(/"/g, '&quot;')}" oninput="actualizarCampoItem('${target}', ${idx}, 'unit', this.value)" class="w-16 mx-auto block text-center px-1 py-1 bg-transparent border-b border-transparent focus:border-blue-500 focus:outline-none text-slate-700"></td>
                                <td class="py-2 px-2"><input type="number" min="1" value="${item.qty}" oninput="actualizarCampoItem('${target}', ${idx}, 'qty', this.value)" class="w-14 mx-auto block text-center px-1 py-1 bg-transparent border-b border-transparent focus:border-blue-500 focus:outline-none font-bold text-slate-800"></td>
                                <td class="py-2 px-2"><input type="number" min="0" step="0.01" value="${item.price}" oninput="actualizarCampoItem('${target}', ${idx}, 'price', this.value)" class="w-20 ml-auto block text-right px-1 py-1 bg-transparent border-b border-transparent focus:border-blue-500 focus:outline-none font-semibold text-slate-800"></td>
                                <td class="py-2 px-2 text-center text-[10px] text-slate-500">${item.stock ?? 'Manual'} ${item.availability ? '• ' + item.availability : ''}</td>
                                <td class="py-2 px-3 text-right font-extrabold text-slate-900" id="${target}-sub-${idx}">${Number(sub).toFixed(2)}</td>
                                <td class="py-2 px-2 text-center"><button type="button" onclick="eliminarFilaItem('${target}', ${idx})" class="text-slate-400 hover:text-rose-500 p-1 rounded-lg transition" title="Quitar fila"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button></td>
                            </tr>
                        `;
                    }).join('');
                if (typeof lucide !== 'undefined') lucide.createIcons();
            } else {
                items.forEach((item, idx) => {
                    const sub = (Number(item.qty) || 0) * (Number(item.price) || 0);
                    total += sub;
                    const subEl = document.getElementById(`${target}-sub-${idx}`);
                    if (subEl) subEl.textContent = Number(sub).toFixed(2);
                });
            }
            const disc = parseFloat(document.getElementById(target + 'DiscountInput')?.value) || 0;
            const grand = Math.max(0, total - disc);
            const subDisplay = document.getElementById(target + 'SubtotalDisplay');
            if (subDisplay) subDisplay.textContent = formatearBs(total);
            const totDisplay = document.getElementById(target + 'TotalDisplay');
            if (totDisplay) totDisplay.textContent = formatearBs(grand);
        }

        // ===== LÓGICA DE LOGIN (admin / Miequipo09), BLOQUEO 10 MIN Y CARRUSEL =====
        const LOGIN_MAX_ATTEMPTS = 3;
        const LOGIN_LOCKOUT_MS = 10 * 60 * 1000;
        let loginFailedAttempts = 0;
        let loginLockoutUntil = 0;
        let loginLockoutTimer = null;

        let loginSlideImages = ['', '', ''];
        let currentLoginSlide = 0;
        const loginSlidesMeta = [
            {
                badge: 'MSCONFIG • TRINIDAD - BENI',
                title: 'Equipos y Servicios Tecnológicos',
                desc: 'Gestiona cotizaciones verticales, notas de venta, inventario sincronizado y respaldos en la nube con acceso protegido.'
            },
            {
                badge: 'INVENTARIO • EN TIEMPO REAL',
                title: 'Control de Stock y Pedidos',
                desc: 'Administra tus productos, precios unitarios, disponibilidad inmediata y pedidos pendientes desde un solo lugar.'
            },
            {
                badge: 'CAJA Y REPORTES • AUTOMÁTICO',
                title: 'Arqueo de Caja e Historial',
                desc: 'Visualiza ventas confirmadas, métodos de pago y cotizaciones con numeración autoincrementable.'
            }
        ];

        function actualizarTextoSlideDemo(idx) {
            if (currentDemoRole !== 'superadmin') return;
            const i = idx - 1;
            const badgeVal = document.getElementById('loginSlideBadgeInput' + idx)?.value || '';
            const titleVal = document.getElementById('loginSlideTitleInput' + idx)?.value || '';
            const descVal = document.getElementById('loginSlideDescInput' + idx)?.value || '';
            loginSlidesMeta[i] = { badge: badgeVal, title: titleVal, desc: descVal };
            actualizarSlideActivoLogin();
        }

        function actualizarEstadoBloqueoLogin() {
            const banner = document.getElementById('loginLockoutBanner');
            const textEl = document.getElementById('loginLockoutText');
            const btn = document.getElementById('loginSubmitBtn');
            const remaining = loginLockoutUntil - Date.now();

            if (remaining > 0) {
                const mins = Math.floor(remaining / 60000);
                const secs = Math.floor((remaining % 60000) / 1000);
                if (textEl) textEl.textContent = `Acceso bloqueado por seguridad tras 3 intentos fallidos. Intenta en ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.`;
                if (banner) banner.classList.remove('hidden');
                if (btn) btn.disabled = true;
                return true;
            } else {
                if (loginLockoutTimer) {
                    clearInterval(loginLockoutTimer);
                    loginLockoutTimer = null;
                }
                if (banner) banner.classList.add('hidden');
                if (btn) btn.disabled = false;
                if (loginLockoutUntil > 0) {
                    loginLockoutUntil = 0;
                    loginFailedAttempts = 0;
                }
                return false;
            }
        }

        function iniciarSesionDemo(event) {
            event.preventDefault();
            if (actualizarEstadoBloqueoLogin()) return;

            const user = (document.getElementById('loginUsername')?.value || '').trim();
            const pass = document.getElementById('loginPassword')?.value || '';
            const errEl = document.getElementById('loginErrorMsg');

            if (user === 'admin' && pass === 'Miequipo09') {
                loginFailedAttempts = 0;
                if (errEl) errEl.classList.add('hidden');
                document.getElementById('loginScreen')?.classList.add('hidden');
                mostrarMensaje('Bienvenido, admin.');
                return;
            }

            loginFailedAttempts++;
            if (loginFailedAttempts >= LOGIN_MAX_ATTEMPTS) {
                loginLockoutUntil = Date.now() + LOGIN_LOCKOUT_MS;
                actualizarEstadoBloqueoLogin();
                if (loginLockoutTimer) clearInterval(loginLockoutTimer);
                loginLockoutTimer = setInterval(actualizarEstadoBloqueoLogin, 1000);
                if (errEl) errEl.classList.add('hidden');
                return;
            }

            if (errEl) {
                errEl.textContent = `Usuario o contraseña incorrectos. Intento ${loginFailedAttempts} de ${LOGIN_MAX_ATTEMPTS}.`;
                errEl.classList.remove('hidden');
            }
        }

        function toggleVerPasswordLogin() {
            const input = document.getElementById('loginPassword');
            const icon = document.getElementById('loginEyeIcon');
            if (!input) return;
            const isPass = input.type === 'password';
            input.type = isPass ? 'text' : 'password';
            if (icon) {
                icon.setAttribute('data-lucide', isPass ? 'eye-off' : 'eye');
                if (typeof lucide !== 'undefined') lucide.createIcons();
            }
        }

        function actualizarSlideActivoLogin() {
            const meta = loginSlidesMeta[currentLoginSlide] || loginSlidesMeta[0];
            const bg = document.getElementById('loginActiveSlideBg');
            const badge = document.getElementById('loginSlideBadge');
            const title = document.getElementById('loginSlideTitle');
            const desc = document.getElementById('loginSlideDesc');

            if (bg) {
                const img = loginSlideImages[currentLoginSlide];
                bg.style.backgroundImage = img ? `url('${img}')` : 'none';
            }
            if (badge) badge.textContent = meta.badge || '';
            if (title) title.textContent = meta.title || '';
            if (desc) desc.textContent = meta.desc || '';

            [0, 1, 2].forEach(i => {
                const dot = document.getElementById('loginDot' + i);
                if (dot) {
                    dot.className = i === currentLoginSlide
                        ? 'w-5 h-1.5 rounded-full bg-sky-400 transition-all'
                        : 'w-1.5 h-1.5 rounded-full bg-white/40 transition-all';
                }
            });
        }

        function irASlideLogin(idx) {
            currentLoginSlide = idx;
            actualizarSlideActivoLogin();
        }

        function moverSlideLogin(dir) {
            currentLoginSlide = (currentLoginSlide + dir + 3) % 3;
            actualizarSlideActivoLogin();
        }

        function convertirANotaVenta(source) {
            const clientName = document.getElementById(source + 'ClientName')?.value || '';
            const clientNit = document.getElementById(source + 'ClientNit')?.value || '';
            const clientPhone = document.getElementById(source + 'ClientPhone')?.value || '';

            document.getElementById('saleClientName').value = clientName;
            document.getElementById('saleClientNit').value = clientNit;
            document.getElementById('saleClientPhone').value = clientPhone;

            if (source === 'quote') {
                formItems.sale = formItems.quote.map(i => ({ ...i }));
                document.getElementById('saleSourceBadge').textContent = 'Origen: Cotización de Productos';
            } else {
                formItems.sale = formItems.serviceQuote.map(i => ({
                    productId: '',
                    detail: i.detail,
                    brand: '-',
                    model: '-',
                    color: '-',
                    unit: 'Serv.',
                    qty: i.qty,
                    price: i.price,
                    stock: '-',
                    availability: 'Servicio',
                    status: 'Activo'
                }));
                document.getElementById('saleSourceBadge').textContent = 'Origen: Cotización de Servicios';
            }

            renderizarTablaFormulario('sale');
            switchTab('sale');
            mostrarMensaje(`Datos jalados desde ${source === 'quote' ? 'Cotización de Productos' : 'Cotización de Servicios'} a Nota de Venta.`);
        }

        function guardarCotizacionDemo(target) {
            const prefix = (document.getElementById('bizQuotePrefix')?.value || 'COT-').trim();
            const nextNumEl = document.getElementById('bizQuoteNext');
            const nextNum = parseInt(nextNumEl?.value, 10) || (seedData.quotesHistory.length + 1);
            const formattedNum = prefix + String(nextNum).padStart(4, '0');

            const isService = target === 'serviceQuote';
            const clientName = (document.getElementById(isService ? 'serviceQuoteClientName' : 'quoteClientName')?.value || '').trim() || 'Cliente General';
            const clientNit = (document.getElementById(isService ? 'serviceQuoteClientNit' : 'quoteClientNit')?.value || '').trim() || 'S/N';
            const dateVal = document.getElementById(isService ? 'serviceQuoteDate' : 'quoteDate')?.value || new Date().toISOString().slice(0, 10);

            const validItems = (formItems[target] || []).filter(i => (i.detail || '').trim() !== '');
            const subtotal = validItems.reduce((sum, i) => sum + ((Number(i.qty) || 0) * (Number(i.price) || 0)), 0);
            const disc = parseFloat(document.getElementById(isService ? 'serviceQuoteDiscountInput' : 'quoteDiscountInput')?.value) || 0;
            const total = Math.max(0, subtotal - disc);

            seedData.quotesHistory.unshift({
                id: 'quote_' + Date.now(),
                number: formattedNum,
                date: dateVal,
                savedAt: new Date().toLocaleString('es-BO'),
                clientName,
                clientNit,
                total,
                status: 'ACTIVA',
                items: validItems.length > 0 ? validItems.map(i => ({ qty: i.qty || 1, detail: i.detail })) : [{ qty: 1, detail: 'Ítem cotizado' }]
            });

            // Autoincrementar siempre el contador (aunque luego se anule la cotización)
            const newNext = nextNum + 1;
            if (nextNumEl) nextNumEl.value = String(newNext);
            actualizarDisplaysNumeracion();

            renderizarDatosReales();
            mostrarMensaje(`Cotización ${formattedNum} guardada. Siguiente número: ${prefix}${String(newNext).padStart(4, '0')}.`);
        }

        function actualizarDisplaysNumeracion() {
            const qPrefix = (document.getElementById('bizQuotePrefix')?.value || 'COT-').trim();
            const qNext = parseInt(document.getElementById('bizQuoteNext')?.value, 10) || 1;
            const qFormatted = `N° ${qPrefix}${String(qNext).padStart(4, '0')}`;

            const qDisp = document.getElementById('quoteNumberDisplay');
            if (qDisp) qDisp.textContent = qFormatted;
            const sqDisp = document.getElementById('serviceQuoteNumberDisplay');
            if (sqDisp) sqDisp.textContent = qFormatted;

            const sPrefix = (document.getElementById('bizSalePrefix')?.value || 'NV-').trim();
            const sNext = parseInt(document.getElementById('bizSaleNext')?.value, 10) || 1;
            const sFormatted = `N° ${sPrefix}${String(sNext).padStart(4, '0')}`;

            const sDisp = document.getElementById('saleNumberDisplay');
            if (sDisp) sDisp.textContent = sFormatted;
        }

        function guardarNotaVentaDemo() {
            const prefix = (document.getElementById('bizSalePrefix')?.value || 'NV-').trim();
            const nextNumEl = document.getElementById('bizSaleNext');
            const nextNum = parseInt(nextNumEl?.value, 10) || (seedData.salesHistory.length + 1);
            const formattedNum = prefix + String(nextNum).padStart(4, '0');

            const clientName = (document.getElementById('saleClientName')?.value || '').trim() || 'Cliente General';
            const clientNit = (document.getElementById('saleClientNit')?.value || '').trim() || 'S/N';
            const dateVal = document.getElementById('saleDate')?.value || new Date().toISOString().slice(0, 10);
            const paymentMethod = document.getElementById('salePaymentMethod')?.value || 'Efectivo';

            const validItems = (formItems.sale || []).filter(i => (i.detail || '').trim() !== '');
            const subtotal = validItems.reduce((sum, i) => sum + ((Number(i.qty) || 0) * (Number(i.price) || 0)), 0);
            const disc = parseFloat(document.getElementById('saleDiscountInput')?.value) || 0;
            const total = Math.max(0, subtotal - disc);

            seedData.salesHistory.unshift({
                id: 'sale_' + Date.now(),
                number: formattedNum,
                date: dateVal,
                createdAt: new Date().toLocaleString('es-BO'),
                clientName,
                clientNit,
                paymentMethod,
                discount: disc,
                total,
                status: 'ACTIVA',
                items: validItems.length > 0 ? validItems.map(i => ({ qty: i.qty || 1, detail: i.detail })) : [{ qty: 1, detail: 'Venta realizada' }]
            });

            // Autoincrementar siempre el contador de Nota de Venta
            const newNext = nextNum + 1;
            if (nextNumEl) nextNumEl.value = String(newNext);
            actualizarDisplaysNumeracion();

            renderizarDatosReales();
            renderizarCajaYReportes();
            mostrarMensaje(`Nota de Venta ${formattedNum} confirmada. Siguiente número: ${prefix}${String(newNext).padStart(4, '0')}.`);
        }

        function anularCotizacionDemo(quoteId) {
            const q = seedData.quotesHistory.find(x => x.id === quoteId);
            if (!q) return;
            q.status = 'ANULADA';
            // El contador de numeración NO se reduce al anular
            renderizarDatosReales();
            mostrarMensaje(`Cotización ${q.number} anulada. La numeración autoincrementable NO retrocede.`);
        }

        function nuevaCotizacionServicios() {
            formItems.serviceQuote = [
                { productId: '', detail: '', qty: 1, price: 0 },
                { productId: '', detail: '', qty: 1, price: 0 },
                { productId: '', detail: '', qty: 1, price: 0 },
                { productId: '', detail: '', qty: 1, price: 0 }
            ];
            document.getElementById('serviceQuoteClientName').value = '';
            document.getElementById('serviceQuoteClientNit').value = '';
            document.getElementById('serviceQuoteClientPhone').value = '';
            const disc = document.getElementById('serviceQuoteDiscountInput');
            if (disc) disc.value = '0';
            renderizarTablaFormulario('serviceQuote');
            mostrarMensaje('Nueva cotización de servicios lista.');
        }

        let currentInventoryFilter = 'Todos';

        function renderizarDatosReales() {
            // Contadores de barra superior
            const navSaleBadge = document.getElementById('navSaleBadge');
            if (navSaleBadge) navSaleBadge.textContent = seedData.salesHistory.length;
            const navProdBadge = document.getElementById('navProdBadge');
            if (navProdBadge) navProdBadge.textContent = seedData.productsDB.length;

            // KPIs de resumen en Base de Datos
            const totalItemsReg = seedData.productsDB.length;
            const totalStockUnits = seedData.productsDB.reduce((sum, p) => sum + (Number(p.stock) || 0), 0);
            const totalStockValue = seedData.productsDB.reduce((sum, p) => sum + ((Number(p.stock) || 0) * (Number(p.price) || 0)), 0);
            const pendingOrdersCount = seedData.productsDB.filter(p => p.availability === 'A Pedido' && p.orderStatus === 'No Entregado').length;

            const kpiItemsEl = document.getElementById('invKpiItemsCount');
            if (kpiItemsEl) kpiItemsEl.textContent = totalItemsReg;
            const kpiUnitsEl = document.getElementById('invKpiStockUnits');
            if (kpiUnitsEl) kpiUnitsEl.textContent = totalStockUnits;
            const kpiValEl = document.getElementById('invKpiStockValue');
            if (kpiValEl) kpiValEl.textContent = formatearBs(totalStockValue);
            const kpiPendEl = document.getElementById('invKpiPendingOrders');
            if (kpiPendEl) kpiPendEl.textContent = pendingOrdersCount;

            // Inventario con filtro y búsqueda
            const qInv = (document.getElementById('inventorySearchInput')?.value || '').toLowerCase().trim();
            const filteredProds = seedData.productsDB.filter(p => {
                const matchText = !qInv || `${p.detail} ${p.brand} ${p.model} ${p.color}`.toLowerCase().includes(qInv);
                const matchFilter =
                    currentInventoryFilter === 'Todos' ||
                    (currentInventoryFilter === 'En Stock' && p.availability === 'En Stock') ||
                    (currentInventoryFilter === 'A Pedido' && p.availability === 'A Pedido') ||
                    (currentInventoryFilter === 'No Entregado' && p.orderStatus === 'No Entregado') ||
                    (currentInventoryFilter === 'Entregado' && p.orderStatus === 'Entregado');
                return matchText && matchFilter;
            });

            const invBadge = document.getElementById('inventoryCountBadge');
            if (invBadge) invBadge.textContent = `${filteredProds.length} productos`;

            const invBody = document.getElementById('inventoryTableDemo');
            if (invBody) {
                if (filteredProds.length === 0) {
                    invBody.innerHTML = `<tr><td colspan="10" class="py-6 text-center text-slate-400">No hay productos que coincidan con el filtro.</td></tr>`;
                } else {
                    invBody.innerHTML = filteredProds.map(p => {
                        const stockNum = Number(p.stock || 0);
                        const stockColor = stockNum === 0 ? 'text-rose-600' : 'text-slate-900';
                        const isEnStock = p.availability === 'En Stock';
                        const availBadge = isEnStock
                            ? `<span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold whitespace-nowrap">En Stock</span>`
                            : `<span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold whitespace-nowrap">A Pedido</span>`;
                        const statusText = p.orderStatus || (isEnStock ? 'N/A (En Stock)' : 'No Entregado');
                        const statusBadge = isEnStock
                            ? `<span class="inline-block px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-semibold leading-tight text-center">${statusText}</span>`
                            : `<span class="inline-block px-2 py-0.5 rounded-full ${statusText === 'Entregado' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'} text-[10px] font-bold whitespace-nowrap">${statusText}</span>`;

                        return `
                            <tr class="hover:bg-slate-50/80 transition">
                                <td class="py-3 px-3 font-bold text-slate-900">${p.detail}</td>
                                <td class="py-3 px-3 text-slate-600">${p.brand || '-'}</td>
                                <td class="py-3 px-3 text-slate-600">${p.model || '-'}</td>
                                <td class="py-3 px-3 text-slate-600">${p.color || '-'}</td>
                                <td class="py-3 px-3 text-center text-slate-700">${p.unit || 'Pza.'}</td>
                                <td class="py-3 px-3 text-center">
                                    <div class="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 shadow-xs">
                                        <span class="min-w-[20px] text-center font-extrabold text-xs ${stockColor}">${stockNum}</span>
                                        <button type="button" onclick="sumarStockProductoDemo('${p.id}', 1)" class="px-1.5 py-0.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold rounded transition" title="Sumar +1">+1</button>
                                        <button type="button" onclick="sumarStockProductoDemo('${p.id}', 5)" class="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-900 text-white text-[10px] font-bold rounded transition" title="Sumar lote (+5)">+Lote</button>
                                    </div>
                                </td>
                                <td class="py-3 px-3 text-center">${availBadge}</td>
                                <td class="py-3 px-3 text-center">${statusBadge}</td>
                                <td class="py-3 px-3 text-right font-extrabold text-slate-900 whitespace-nowrap">${formatearBs(p.price)}</td>
                                <td class="py-3 px-3 text-center">
                                    <div class="inline-flex items-center gap-1">
                                        <button type="button" onclick="enviarProductoAFormulario('quote', '${p.id}')" class="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold rounded-lg transition">Cotizar</button>
                                        <button type="button" onclick="enviarProductoAFormulario('sale', '${p.id}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-lg transition">Vender</button>
                                        <button type="button" onclick="editarProductoDBDemo('${p.id}')" class="p-1 text-slate-400 hover:text-blue-600 rounded-lg transition" title="Editar producto"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                                        <button type="button" onclick="eliminarProductoDBDemo('${p.id}')" class="p-1 text-slate-400 hover:text-rose-600 rounded-lg transition" title="Eliminar producto"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                                    </div>
                                </td>
                            </tr>
                        `;
                    }).join('');
                }
            }

            // Historial de Cotizaciones de Productos
            const qBadge = document.getElementById('quotesCountBadge');
            if (qBadge) qBadge.textContent = `${seedData.quotesHistory.length} registro(s)`;
            const qBody = document.getElementById('quotesHistoryBody');
            if (qBody) {
                qBody.innerHTML = seedData.quotesHistory.map(q => {
                    const summary = (q.items || []).map(i => `${i.qty}x ${i.detail}`).join(', ');
                    const isCancelled = q.status === 'ANULADA';
                    const statusBadge = isCancelled
                        ? `<span class="inline-block ml-1.5 px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">ANULADA</span>`
                        : '';
                    return `
                        <tr class="${isCancelled ? 'bg-slate-50/70 opacity-75' : 'hover:bg-slate-50'}">
                            <td class="py-2.5 px-3 font-extrabold text-slate-900">${q.number}${statusBadge}</td>
                            <td class="py-2.5 px-3 text-slate-600">${q.date}<br><span class="text-[10px] text-slate-400">${q.savedAt || ''}</span></td>
                            <td class="py-2.5 px-3 font-semibold text-slate-800">${q.clientName}<br><span class="text-[10px] text-slate-500">NIT: ${q.clientNit}</span></td>
                            <td class="py-2.5 px-3 text-slate-600 max-w-xs truncate" title="${summary}">${summary}</td>
                            <td class="py-2.5 px-3 text-right font-bold text-blue-700">${formatearBs(q.total)}</td>
                            <td class="py-2.5 px-3 text-center">
                                <div class="inline-flex items-center gap-1.5">
                                    <button onclick="verPdfCotizacionDemo('${q.id}')" class="px-2 py-1 text-[11px] font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg">PDF</button>
                                    <button onclick="mostrarMensaje('${q.number} cargada en el formulario.')" class="px-2 py-1 text-[11px] font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg">Cargar</button>
                                    ${!isCancelled ? `<button onclick="switchTab('sale'); mostrarMensaje('${q.number} convertida a Nota de Venta.')" class="px-2 py-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg">A Venta</button>` : ''}
                                    ${!isCancelled ? `<button onclick="anularCotizacionDemo('${q.id}')" class="px-2 py-1 text-[11px] font-bold text-rose-600 bg-white hover:bg-rose-50 border border-rose-200 rounded-lg">Anular</button>` : ''}
                                </div>
                            </td>
                        </tr>
                    `;
                }).join('');
            }
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }

        function verPdfCotizacionDemo(quoteId) {
            const q = seedData.quotesHistory.find(x => x.id === quoteId);
            if (!q) {
                mostrarMensaje('No se encontró la cotización para generar el PDF.');
                return;
            }
            const bizName = document.getElementById('bizName')?.value || 'MSCONFIG';
            const bizNit = document.getElementById('bizNit')?.value || '7648278014';
            const bizSlogan = document.getElementById('bizSlogan')?.value || 'Equipos y Servicios Tecnológicos';
            const bizPhone = document.getElementById('bizPhone')?.value || '+591 77463893';
            const bizEmail = document.getElementById('bizEmail')?.value || 'msconfigbeni@gmail.com';
            const bizAddress = document.getElementById('bizAddress')?.value || 'Zona Sitraluz, Calle #3 S/N, Trinidad - Beni';
            const bizSocial1 = document.getElementById('bizSocial1')?.value || 'fb.com/msconfigbeni';
            const bizSocial2 = document.getElementById('bizSocial2')?.value || 'msconfigbeni';

            const itemsRows = (q.items || []).map((item, idx) => {
                const qty = Number(item.qty) || 1;
                const price = Number(item.price) || 0;
                const sub = qty * price;
                return `
                    <tr class="border-b border-slate-200">
                        <td class="py-2.5 px-2 text-center font-bold text-slate-700">${idx + 1}</td>
                        <td class="py-2.5 px-2 font-semibold text-slate-900">${item.detail || '-'}</td>
                        <td class="py-2.5 px-2 text-slate-700">${item.brand || '-'}</td>
                        <td class="py-2.5 px-2 text-slate-700">${item.model || '-'}</td>
                        <td class="py-2.5 px-2 text-slate-700">${item.color || '-'}</td>
                        <td class="py-2.5 px-2 text-center text-slate-700">${item.unit || 'Unidad'}</td>
                        <td class="py-2.5 px-2 text-center font-bold text-slate-800">${qty}</td>
                        <td class="py-2.5 px-2 text-right text-slate-800">${price.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td class="py-2.5 px-2 text-right font-extrabold text-slate-900">${sub.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    </tr>
                `;
            }).join('');

            const isCancelled = q.status === 'ANULADA';
            const subtotalVal = Number(q.subtotal ?? q.total) || 0;
            const discountVal = Number(q.discount) || 0;
            const totalVal = Number(q.total) || 0;
            const titleEl = document.getElementById('pdfModalTitle');
            if (titleEl) titleEl.textContent = `Vista Previa PDF — ${q.number}`;

            const area = document.getElementById('pdfPrintableArea');
            if (area) {
                area.innerHTML = `
                    <!-- Encabezado con Logo y Datos de Empresa -->
                    <div class="flex items-start gap-4 pb-4">
                        <div class="w-20 h-16 rounded-xl border border-slate-200 bg-white flex items-center justify-center shadow-xs shrink-0 overflow-hidden p-1.5">
                            <img src="${obtenerLogoActualSrc()}" onerror="this.onerror=null; this.src=MSCONFIG_FALLBACK_LOGO;" alt="${bizName}" class="msconfig-logo-img w-full h-full object-contain">
                        </div>
                        <div class="space-y-0.5 text-[11px] text-slate-600 leading-snug">
                            <h2 class="text-xl font-extrabold text-slate-900 leading-tight">${bizName}</h2>
                            <p class="text-xs font-semibold text-sky-600">${bizSlogan}</p>
                            <p><strong>NIT:</strong> ${bizNit} &nbsp;&nbsp; ${bizEmail}</p>
                            <p>Tel: ${bizPhone}</p>
                            <p>Dir: ${bizAddress}</p>
                            <p class="flex flex-wrap items-center gap-x-3 pt-0.5 font-semibold text-slate-700">
                                <span><span class="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-blue-600 text-white text-[9px] font-bold mr-1">f</span>${bizSocial1}</span>
                                <span><span class="inline-flex items-center justify-center w-3.5 h-3.5 rounded bg-rose-500 text-white text-[9px] font-bold mr-1">ig</span>${bizSocial2}</span>
                            </p>
                        </div>
                    </div>

                    <!-- Recuadro de Cotización -->
                    <div class="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs space-y-1">
                        <span class="inline-block bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md">Cotización</span>
                        <div class="text-lg font-extrabold text-slate-900">N° ${q.number}</div>
                        <div class="text-[11px] text-slate-600 space-y-0.5 pt-0.5">
                            <div>Fecha: <strong class="text-slate-800">${q.date}</strong></div>
                            <div>Validez: <strong class="text-slate-800">${q.validity || '15 días'}</strong></div>
                            <div>Tiempo de entrega: <strong class="text-slate-800">${q.deliveryTime || '3 días'}</strong></div>
                        </div>
                        ${isCancelled ? `<div class="mt-1 text-[10px] font-extrabold text-rose-600 uppercase">DOCUMENTO ANULADO</div>` : ''}
                    </div>

                    <div class="border-t-2 border-slate-900 pt-3">
                        <!-- Datos del Cliente en 3 columnas -->
                        <div class="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <div><span class="text-slate-500 block text-[10px]">Cliente / Razón Social:</span><strong class="text-slate-900">${q.clientName}</strong></div>
                            <div><span class="text-slate-500 block text-[10px]">NIT / CI:</span><strong class="text-slate-900">${q.clientNit || '-'}</strong></div>
                            <div><span class="text-slate-500 block text-[10px]">Celular / Contacto:</span><strong class="text-slate-900">${q.clientPhone || '-'}</strong></div>
                        </div>
                    </div>

                    <!-- Tabla Completa de Productos -->
                    <table class="w-full text-left border-collapse text-[11px] rounded-xl overflow-hidden border border-slate-200">
                        <thead>
                            <tr class="bg-slate-900 text-white uppercase text-[9px] tracking-wider">
                                <th class="py-2.5 px-2 text-center w-9">NRO.</th>
                                <th class="py-2.5 px-2">NOMBRE / DETALLE DEL PRODUCTO</th>
                                <th class="py-2.5 px-2">MARCA</th>
                                <th class="py-2.5 px-2">MODELO</th>
                                <th class="py-2.5 px-2">COLOR</th>
                                <th class="py-2.5 px-2 text-center">UNIDAD</th>
                                <th class="py-2.5 px-2 text-center w-12">CANT.</th>
                                <th class="py-2.5 px-2 text-right w-16">P. UNIT.</th>
                                <th class="py-2.5 px-2 text-right w-18">SUBTOTAL</th>
                            </tr>
                        </thead>
                        <tbody>${itemsRows}</tbody>
                    </table>

                    <!-- Observaciones y Condiciones -->
                    <div class="space-y-1.5">
                        <div class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Observaciones y Condiciones</div>
                        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 text-[11px] text-slate-700 leading-relaxed">
                            Precios expresados en moneda local. Productos con disponibilidad "A Pedido" sujetos a confirmación de entrega. Gracias por su preferencia.
                        </div>
                    </div>

                    <!-- Resumen de Totales -->
                    <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs">
                        <div class="flex justify-between items-center text-slate-600">
                            <span>Subtotal:</span>
                            <strong class="text-slate-900">${formatearBs(subtotalVal)}</strong>
                        </div>
                        <div class="flex justify-between items-center text-slate-600">
                            <span>Descuento:</span>
                            <strong class="text-slate-900">${formatearBs(discountVal)}</strong>
                        </div>
                        <div class="flex justify-between items-center pt-2 border-t border-slate-300 text-sm">
                            <span class="font-extrabold text-slate-900 uppercase">Total General:</span>
                            <span class="font-extrabold text-blue-600 text-base">${formatearBs(totalVal)}</span>
                        </div>
                    </div>
                `;
            }
            document.getElementById('pdfPreviewModal')?.classList.remove('hidden');
            if (typeof lucide !== 'undefined') lucide.createIcons();
            aplicarFallbackLogoMSCONFIG();
        }

        function cerrarModalPdf() {
            document.getElementById('pdfPreviewModal')?.classList.add('hidden');
        }

        function descargarPdfDirecto() {
            const area = document.getElementById('pdfPrintableArea');
            if (!area) return;
            const titleText = (document.getElementById('pdfModalTitle')?.textContent || 'cotizacion_msconfig').replace(/[^a-zA-Z0-9_-]/g, '_');
            if (typeof html2pdf === 'undefined') {
                mostrarMensaje('La librería PDF aún está cargando. Intenta nuevamente en un segundo.');
                return;
            }

            // Expandir temporalmente el área visible sin clonar a position:fixed (evita PDF en blanco en html2canvas)
            const prevMaxHeight = area.style.maxHeight;
            const prevOverflow = area.style.overflow;
            const hadMaxHClass = area.classList.contains('max-h-[75vh]');
            const hadOverflowClass = area.classList.contains('overflow-y-auto');

            area.classList.remove('max-h-[75vh]', 'overflow-y-auto');
            area.style.maxHeight = 'none';
            area.style.overflow = 'visible';

            const restaurarEstilos = () => {
                area.style.maxHeight = prevMaxHeight;
                area.style.overflow = prevOverflow;
                if (hadMaxHClass) area.classList.add('max-h-[75vh]');
                if (hadOverflowClass) area.classList.add('overflow-y-auto');
            };

            const opt = {
                margin: [8, 8, 8, 8],
                filename: `${titleText}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: {
                    scale: 2,
                    useCORS: true,
                    backgroundColor: '#ffffff',
                    scrollY: 0,
                    scrollX: 0
                },
                jsPDF: { unit: 'mm', format: 'letter', orientation: 'portrait' }
            };

            setTimeout(() => {
                html2pdf().set(opt).from(area).save().then(() => {
                    restaurarEstilos();
                    mostrarMensaje(`PDF "${titleText}.pdf" descargado completo en tu equipo.`);
                }).catch(() => {
                    restaurarEstilos();
                    mostrarMensaje('No se pudo generar el PDF automáticamente.');
                });
            }, 150);
        }

        function imprimirPdfActual() {
            const area = document.getElementById('pdfPrintableArea');
            if (!area) return;
            window.print();
        }

        function cerrarSesionDemo() {
            document.getElementById('loginScreen')?.classList.remove('hidden');
            const passEl = document.getElementById('loginPassword');
            if (passEl) passEl.value = '';
            document.getElementById('loginErrorMsg')?.classList.add('hidden');
            mostrarMensaje('Sesión cerrada.');
        }

        let currentDemoRole = 'superadmin';
        let usersDBDemo = [
            { id: 'u_super', username: 'superadmin', role: 'superadmin', active: true },
            { id: 'u_admin', username: 'admin', role: 'admin', active: true }
        ];

        function renderizarUsuariosDemo() {
            const tbody = document.getElementById('usersTableBody');
            const badge = document.getElementById('usersCountBadge');
            if (badge) badge.textContent = `${usersDBDemo.length} usuario(s)`;
            if (!tbody) return;
            const isSuper = currentDemoRole === 'superadmin';

            tbody.innerHTML = usersDBDemo.map(u => `
                <tr class="hover:bg-slate-50">
                    <td class="py-2.5 px-3 font-bold text-slate-900">${u.username}</td>
                    <td class="py-2.5 px-3">
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${u.role === 'superadmin' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'}">${u.role}</span>
                    </td>
                    <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">Activo</span></td>
                    <td class="py-2.5 px-3 text-center">
                        ${isSuper && u.username !== 'superadmin'
                            ? `<button type="button" onclick="eliminarUsuarioDemo('${u.id}')" class="text-xs font-bold text-rose-600 hover:underline">Eliminar</button>`
                            : `<span class="text-[11px] text-slate-400">${u.username === 'superadmin' ? 'Principal' : 'Solo lectura'}</span>`
                        }
                    </td>
                </tr>
            `).join('');
        }

        function agregarUsuarioDemo(event) {
            event.preventDefault();
            if (currentDemoRole !== 'superadmin') {
                mostrarMensaje('Solo el superadmin puede agregar nuevos usuarios.');
                return;
            }
            const username = document.getElementById('newUsername').value.trim();
            const role = document.getElementById('newUserRole').value;
            if (!username) return;
            if (usersDBDemo.some(u => u.username.toLowerCase() === username.toLowerCase())) {
                mostrarMensaje(`El usuario "${username}" ya existe.`);
                return;
            }
            usersDBDemo.push({ id: 'u_' + Date.now(), username, role, active: true });
            document.getElementById('addUserForm').reset();
            renderizarUsuariosDemo();
            mostrarMensaje(`Usuario "${username}" (${role}) agregado correctamente.`);
        }

        function eliminarUsuarioDemo(id) {
            if (currentDemoRole !== 'superadmin') return;
            usersDBDemo = usersDBDemo.filter(u => u.id !== id);
            renderizarUsuariosDemo();
            mostrarMensaje('Usuario eliminado del sistema.');
        }

        function cambiarMiContrasenaDemo(event) {
            event.preventDefault();
            const newPass = document.getElementById('myNewPass').value;
            if (newPass.length < 4) {
                mostrarMensaje('La nueva contraseña debe tener al menos 4 caracteres.');
                return;
            }
            document.getElementById('myCurrentPass').value = '';
            document.getElementById('myNewPass').value = '';
            mostrarMensaje(`Contraseña de "${currentDemoRole}" actualizada correctamente.`);
        }

        // ===== CAJA Y REPORTES =====
        let currentReportView = 'money';

        function cambiarVistaCaja(vista) {
            currentReportView = vista;
            ['money', 'sales', 'units'].forEach(v => {
                const kpi = document.getElementById('kpi-' + v);
                if (kpi) {
                    if (v === vista) {
                        kpi.classList.add('border-2', 'border-emerald-500');
                        kpi.classList.remove('border-slate-200');
                    } else {
                        kpi.classList.remove('border-2', 'border-emerald-500');
                        kpi.classList.add('border-slate-200');
                    }
                }
                const tabBtn = document.getElementById('tabReport-' + v);
                if (tabBtn) {
                    tabBtn.className = v === vista
                        ? 'px-3 py-1.5 rounded-lg text-[11px] font-bold bg-white text-emerald-950 shadow transition'
                        : 'px-3 py-1.5 rounded-lg text-[11px] font-bold text-emerald-100 hover:bg-emerald-800 transition';
                }
            });
            renderizarCajaYReportes();
        }

        function renderizarCajaYReportes() {
            const activeSales = seedData.salesHistory.filter(s => s.status !== 'ANULADA');
            const cancelledSales = seedData.salesHistory.filter(s => s.status === 'ANULADA');

            const totalMoney = activeSales.reduce((sum, s) => sum + (Number(s.total) || 0), 0);
            const totalDiscounts = activeSales.reduce((sum, s) => sum + (Number(s.discount) || 0), 0);
            const totalUnits = activeSales.reduce((sum, s) => {
                return sum + (s.items || []).reduce((a, i) => a + (Number(i.qty) || 0), 0);
            }, 0);
            const avgTicket = activeSales.length > 0 ? totalMoney / activeSales.length : 0;

            const kpiMoney = document.getElementById('kpiTotalMoney');
            if (kpiMoney) kpiMoney.textContent = formatearBs(totalMoney);
            const kpiSales = document.getElementById('kpiSalesCount');
            if (kpiSales) kpiSales.textContent = activeSales.length;
            const kpiSalesSub = document.getElementById('kpiSalesSub');
            if (kpiSalesSub) kpiSalesSub.textContent = `${activeSales.length} confirmada(s) • ${cancelledSales.length} anulada(s)`;
            const kpiUnits = document.getElementById('kpiUnitsCount');
            if (kpiUnits) kpiUnits.textContent = totalUnits;
            const kpiUnitsSub = document.getElementById('kpiUnitsSub');
            if (kpiUnitsSub) kpiUnitsSub.textContent = `${totalUnits} unid. • Ticket prom: ${formatearBs(avgTicket)}`;
            const kpiDisc = document.getElementById('kpiDiscountsTotal');
            if (kpiDisc) kpiDisc.textContent = formatearBs(totalDiscounts);
            const kpiDiscSub = document.getElementById('kpiDiscountsSub');
            if (kpiDiscSub) kpiDiscSub.textContent = `Subtotal bruto: ${formatearBs(totalMoney + totalDiscounts)}`;

            const tbody = document.getElementById('reportsDetailBody');
            if (tbody) {
                if (activeSales.length === 0) {
                    tbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-slate-400">No hay ventas confirmadas para mostrar.</td></tr>`;
                } else {
                    tbody.innerHTML = activeSales.map(s => {
                        const qtySum = (s.items || []).reduce((a, i) => a + (Number(i.qty) || 0), 0);
                        const summary = (s.items || []).map(i => `${i.qty}x ${i.detail}`).join(', ') || 'Venta';
                        return `
                            <tr class="hover:bg-emerald-50/40">
                                <td class="py-3 px-4">
                                    <div class="font-extrabold text-slate-900">${s.number}</div>
                                    <div class="text-[11px] text-slate-400">${s.date}</div>
                                </td>
                                <td class="py-3 px-4 text-slate-700">${summary}</td>
                                <td class="py-3 px-4 text-center font-extrabold text-slate-900">${qtySum}</td>
                                <td class="py-3 px-4">
                                    <div class="font-semibold text-slate-800">${s.clientName}</div>
                                    <div class="text-[11px] text-slate-400">NIT/CI: ${s.clientNit}</div>
                                </td>
                                <td class="py-3 px-4 text-center">
                                    <span class="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">${s.paymentMethod || 'Efectivo'}</span>
                                </td>
                                <td class="py-3 px-4 text-right font-extrabold text-emerald-700">${formatearBs(s.total)}</td>
                            </tr>
                        `;
                    }).join('');
                }
            }

            const fUnits = document.getElementById('reportsFooterUnits');
            if (fUnits) fUnits.textContent = `${totalUnits} unid.`;
            const fSales = document.getElementById('reportsFooterSales');
            if (fSales) fSales.textContent = `${activeSales.length} venta(s) confirmada(s)`;
            const fTotal = document.getElementById('reportsFooterTotal');
            if (fTotal) fTotal.textContent = formatearBs(totalMoney);

            const breakdownGrid = document.getElementById('paymentBreakdownGrid');
            if (breakdownGrid) {
                const byMethod = {};
                activeSales.forEach(s => {
                    const m = s.paymentMethod || 'Efectivo';
                    byMethod[m] = (byMethod[m] || 0) + (Number(s.total) || 0);
                });
                const entries = Object.entries(byMethod);
                breakdownGrid.innerHTML = entries.length === 0
                    ? `<div class="col-span-full text-xs text-slate-400 py-2">Sin movimientos confirmados.</div>`
                    : entries.map(([method, amount]) => `
                        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">${method}</span>
                            <div class="text-lg font-extrabold text-slate-900 mt-1">${formatearBs(amount)}</div>
                        </div>
                    `).join('');
            }
        }

        function switchTab(tab) {
            ['quote', 'serviceQuote', 'sale', 'reports', 'inventory', 'business', 'files', 'firebase'].forEach(t => {
                document.getElementById('tab-' + t)?.classList.add('hidden');
                const btn = document.getElementById('btn-' + t);
                if (btn) btn.classList.remove('tab-active');
            });
            document.getElementById('tab-' + tab)?.classList.remove('hidden');
            document.getElementById('btn-' + tab)?.classList.add('tab-active');
            if (tab === 'reports') renderizarCajaYReportes();
            if (tab === 'inventory') renderizarDatosReales();
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }

        let toastTimer = null;
        function mostrarMensaje(texto) {
            const toast = document.getElementById('toast');
            const toastText = document.getElementById('toastText');
            if (!toast || !toastText) return;
            toastText.textContent = texto;
            toast.classList.remove('hidden');
            if (toastTimer) clearTimeout(toastTimer);
            toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
        }

        function actualizarSelectoresYTablaClientes() {
            const badge = document.getElementById('clientsCountBadge');
            if (badge) badge.textContent = `${clientesDemo.length} registrado(s)`;
            const tbody = document.getElementById('clientsTableDemo');
            if (tbody) {
                tbody.innerHTML = clientesDemo.length === 0
                    ? `<tr><td colspan="4" class="py-5 text-center text-slate-400">No hay clientes registrados.</td></tr>`
                    : clientesDemo.map(c => `
                        <tr class="hover:bg-slate-50">
                            <td class="py-2.5 px-4 font-semibold text-slate-900">${c.name}</td>
                            <td class="py-2.5 px-4 text-slate-700">${c.nit}</td>
                            <td class="py-2.5 px-4 text-slate-600">${c.phone || '-'}</td>
                            <td class="py-2.5 px-4 text-center"><span class="inline-block px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">${c.status || 'Al día'}</span></td>
                        </tr>
                    `).join('');
            }
        }

        function descargarArchivoLocal(filename) {
            let content = '';
            let mimeType = 'text/plain;charset=utf-8';

            if (filename === 'database_seed.json') {
                const payload = {
                    businessConfig: {
                        name: document.getElementById('bizName')?.value || 'MSCONFIG',
                        nit: document.getElementById('bizNit')?.value || '7648278014',
                        slogan: document.getElementById('bizSlogan')?.value || 'Equipos y Servicios Tecnológicos',
                        phone: document.getElementById('bizPhone')?.value || '+591 77463893',
                        email: document.getElementById('bizEmail')?.value || 'msconfigbeni@gmail.com',
                        currency: document.getElementById('bizCurrency')?.value || 'Bs.',
                        address: document.getElementById('bizAddress')?.value || 'Zona Sitraluz, Calle #3 S/N, Trinidad - Beni',
                        social1: document.getElementById('bizSocial1')?.value || 'fb.com/msconfigbeni',
                        social2: document.getElementById('bizSocial2')?.value || 'msconfigbeni',
                        quotePrefix: document.getElementById('bizQuotePrefix')?.value || 'COT-',
                        quoteNext: parseInt(document.getElementById('bizQuoteNext')?.value, 10) || 1,
                        salePrefix: document.getElementById('bizSalePrefix')?.value || 'NV-',
                        saleNext: parseInt(document.getElementById('bizSaleNext')?.value, 10) || 1
                    },
                    usersDB: typeof usersDBDemo !== 'undefined' ? usersDBDemo : [],
                    productsDB: seedData.productsDB,
                    clientsDB: typeof clientesDemo !== 'undefined' ? clientesDemo : [],
                    quotesHistory: seedData.quotesHistory,
                    serviceQuotesHistory: seedData.serviceQuotesHistory || [],
                    salesHistory: seedData.salesHistory
                };
                content = JSON.stringify(payload, null, 2);
                mimeType = 'application/json;charset=utf-8';
            } else if (filename === 'styles.css') {
                const styleTag = document.querySelector('style');
                content = styleTag ? styleTag.textContent.trim() : 'body { font-family: "Inter", sans-serif; }';
                mimeType = 'text/css;charset=utf-8';
            } else if (filename === 'app.js') {
                const scripts = Array.from(document.querySelectorAll('script')).filter(s => !s.src && s.textContent.trim().length > 0);
                content = scripts.length > 0 ? scripts[scripts.length - 1].textContent.trim() : '// MSCONFIG app.js';
                mimeType = 'application/javascript;charset=utf-8';
            } else if (filename === 'index.html') {
                content = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
                mimeType = 'text/html;charset=utf-8';
            } else {
                mostrarMensaje(`Archivo no reconocido: ${filename}`);
                return;
            }

            const blob = new Blob([content], { type: mimeType });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            mostrarMensaje(`Descargando "${filename}"...`);
        }

        function descargarTodosArchivosLocales() {
            const files = ['index.html', 'styles.css', 'app.js', 'database_seed.json'];
            files.forEach((file, index) => {
                setTimeout(() => {
                    descargarArchivoLocal(file);
                }, index * 450);
            });
            mostrarMensaje('Iniciando descarga de los 4 archivos locales...');
        }

        actualizarSelectoresYTablaClientes();
        renderizarUsuariosDemo();
        renderizarDatosReales();
        renderizarCajaYReportes();
        actualizarDisplaysNumeracion();
        poblarSelectorProductosVenta();
        renderizarTablaFormulario('quote');

        const MSCONFIG_FALLBACK_LOGO = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 70"><rect width="220" height="70" rx="10" fill="#ffffff"/><text x="110" y="38" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="24" fill="#0f172a">MS<tspan fill="#0284c7">CONFIG</tspan></text><text x="110" y="54" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#64748b">Equipos y Servicios Tecnológicos</text></svg>');
        const LOGO_STORAGE_KEY = 'msconfig_saved_logo_v1';
        const EMPTY_LOGO_DATA = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

        function obtenerLogoActualSrc() {
            try {
                const saved = localStorage.getItem(LOGO_STORAGE_KEY);
                if (saved === '__NONE__') return EMPTY_LOGO_DATA;
                if (saved) return saved;
            } catch (e) {}
            return window.location.protocol.startsWith('http') ? 'logopasistema.png' : MSCONFIG_FALLBACK_LOGO;
        }

        function aplicarFallbackLogoMSCONFIG() {
            const src = obtenerLogoActualSrc();
            document.querySelectorAll('.msconfig-logo-img').forEach(img => {
                img.src = src;
                if (src !== EMPTY_LOGO_DATA && src !== MSCONFIG_FALLBACK_LOGO) {
                    img.onerror = function () {
                        this.onerror = null;
                        this.src = MSCONFIG_FALLBACK_LOGO;
                    };
                }
            });
        }

        function cambiarLogoNegocioDemo(event) {
            const file = event.target?.files?.[0];
            if (!file) return;
            const fileNameEl = document.getElementById('bizLogoFileName');
            if (fileNameEl) fileNameEl.textContent = file.name;

            const reader = new FileReader();
            reader.onload = function (e) {
                const dataUrl = e.target?.result;
                if (!dataUrl) return;
                try {
                    localStorage.setItem(LOGO_STORAGE_KEY, dataUrl);
                } catch (err) {
                    mostrarMensaje('La imagen es muy pesada para guardarse en memoria local.');
                }
                document.querySelectorAll('.msconfig-logo-img').forEach(img => {
                    img.src = dataUrl;
                });
                mostrarMensaje(`Logotipo "${file.name}" guardado y actualizado en todos los formularios.`);
            };
            reader.readAsDataURL(file);
        }

        function restaurarLogoNegocioDemo() {
            try { localStorage.removeItem(LOGO_STORAGE_KEY); } catch (e) {}
            const fileNameEl = document.getElementById('bizLogoFileName');
            if (fileNameEl) fileNameEl.textContent = 'Ningún archivo seleccionado';
            aplicarFallbackLogoMSCONFIG();
            mostrarMensaje('Logo MSCONFIG restaurado y guardado.');
        }

        function quitarLogoNegocioDemo() {
            try { localStorage.setItem(LOGO_STORAGE_KEY, '__NONE__'); } catch (e) {}
            const fileNameEl = document.getElementById('bizLogoFileName');
            if (fileNameEl) fileNameEl.textContent = 'Sin logotipo';
            aplicarFallbackLogoMSCONFIG();
            mostrarMensaje('Logotipo quitado y guardado.');
        }

        function guardarConfiguracionNegocioDemo(event) {
            event.preventDefault();
            actualizarDisplaysNumeracion();
            aplicarFallbackLogoMSCONFIG();
            mostrarMensaje('Configuración de Mi Negocio y logotipo guardados correctamente.');
        }

        function conectarFirebaseDemo() {
            const textarea = document.getElementById('firebaseConfigTextarea');
            const badge = document.getElementById('firebaseStatusBadge');
            if (!textarea) return;
            try {
                const cfg = JSON.parse(textarea.value);
                if (!cfg.projectId) {
                    mostrarMensaje('El JSON debe incluir al menos "projectId".');
                    return;
                }
                if (badge) {
                    badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span> Estado: Conectado a ${cfg.projectId}`;
                    badge.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 shrink-0';
                }
                mostrarMensaje(`Configuración guardada y vinculada a "${cfg.projectId}".`);
            } catch (e) {
                mostrarMensaje('El formato JSON de firebaseConfig no es válido.');
            }
        }

        function desconectarFirebaseDemo() {
            const badge = document.getElementById('firebaseStatusBadge');
            if (badge) {
                badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-slate-400"></span> Estado: Desconectado`;
                badge.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-slate-800 text-slate-300 border border-slate-600 shrink-0';
            }
            mostrarMensaje('Configuración de Firebase desconectada.');
        }

        function subirDatosFirebaseDemo() {
            mostrarMensaje('Datos actuales sincronizados con Firebase (vista previa).');
        }

        aplicarFallbackLogoMSCONFIG();
        if (typeof lucide !== 'undefined') lucide.createIcons();