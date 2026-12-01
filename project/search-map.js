// Search map: Leaflet + OpenStreetMap with monthly-payment price pins.
// Data arrives as a JSON string attribute so it survives React prop passing on
// custom elements. Pin clicks bubble a document-level `af-pin` CustomEvent.

const waitForL = () => new Promise((res, rej) => {
  if (window.L) return res(window.L);
  const t0 = Date.now();
  const tick = () => {
    if (window.L) return res(window.L);
    if (Date.now() - t0 > 12000) return rej(new Error('Leaflet did not load'));
    setTimeout(tick, 50);
  };
  tick();
});

class SearchMap extends HTMLElement {
  static get observedAttributes() { return ['homes', 'selected']; }

  connectedCallback() {
    if (this._host) return;
    this.style.display = 'block';
    this.style.width = '100%';
    this.style.height = '100%';
    this._host = document.createElement('div');
    this._host.style.cssText = 'width:100%; height:100%; background:#E8EDF2;';
    this.appendChild(this._host);
    this._boot();
  }

  disconnectedCallback() { if (this._map) { this._map.remove(); this._map = null; } }
  attributeChangedCallback(n, o) { if (this._map && o !== null) this._draw(); }

  async _boot() {
    try { await waitForL(); } catch (e) { this._fallback(); return; }
    if (!this.isConnected) return;
    const L = window.L;
    this._map = L.map(this._host, { zoomControl: false, scrollWheelZoom: false }).setView([30.3322, -81.6557], 11);
    const zp = this.getAttribute('zoom-pos') || this.getAttribute('zoompos') || this.getAttribute('zoomPos') || 'topright'; if (zp !== 'none') L.control.zoom({ position: zp }).addTo(this._map);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles © Esri, HERE, Garmin, © OpenStreetMap contributors', maxZoom: 16
    }).addTo(this._map);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16 }).addTo(this._map);
    this._layer = L.layerGroup().addTo(this._map);
    this._draw(true);
    setTimeout(() => this._map && this._map.invalidateSize(), 60);
  }

  _fallback() {
    this._host.innerHTML = '<div style="width:100%; height:100%; display:flex; align-items:center; '
      + 'justify-content:center; font-family:\'Nunito Sans\', sans-serif; font-size:13px; color:#595657; '
      + 'background:repeating-linear-gradient(0deg,#E8EDF2 0 38px,#DDE3EC 38px 39px),'
      + 'repeating-linear-gradient(90deg,transparent 0 54px,#DDE3EC 54px 55px);">Map unavailable offline</div>';
  }

  _homes() { try { return JSON.parse(this.getAttribute('homes') || '[]'); } catch (e) { return []; } }

  _draw(fit) {
    const L = window.L;
    if (!L || !this._layer) return;
    this._layer.clearLayers();
    const sel = this.getAttribute('selected') || '';
    const homes = this._homes();
    const pts = [];

    homes.forEach(h => {
      const on = h.id === sel;
      const bg = on ? '#161F40' : '#0063E9';
      const icon = L.divIcon({
        className: '',
        iconSize: [78, 34], iconAnchor: [39, 34],
        html: '<div style="position:relative; display:flex; flex-direction:column; align-items:center;">'
          + '<div style="height:28px; padding:0 11px; display:flex; align-items:center; background:' + bg + '; '
          + 'border:2px solid #FFFFFF; border-radius:999px; box-shadow:0 ' + (on ? '8px 24px rgba(108,154,208,.52)' : '2px 6px rgba(0,0,0,.24)') + '; '
          + 'font-family:\'Poppins\',sans-serif; font-size:12px; font-weight:600; color:#FFFFFF; white-space:nowrap;">'
          + h.pay + '</div>'
          + '<div style="width:0; height:0; margin-top:-1px; border-left:5px solid transparent; border-right:5px solid transparent; border-top:6px solid ' + bg + ';"></div>'
          + '</div>'
      });
      const m = L.marker([h.lat, h.lng], { icon, zIndexOffset: on ? 1000 : 0 }).addTo(this._layer);
      m.on('click', () => {
        document.dispatchEvent(new CustomEvent('af-pin', { detail: { id: h.id } }));
      });
      pts.push([h.lat, h.lng]);
    });

    if (fit && pts.length) this._map.fitBounds(L.latLngBounds(pts).pad(0.22), { animate: false });
  }
}

if (!customElements.get('search-map')) customElements.define('search-map', SearchMap);
