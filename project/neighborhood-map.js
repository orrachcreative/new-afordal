// Street-level neighborhood map: Leaflet + OpenStreetMap tiles.
// Registered as a custom element so it owns its own container and can wait for
// Leaflet to finish loading before touching the DOM (the helmet script race).
// Data arrives as a JSON string attribute so it survives any React prop-passing
// behaviour for custom elements.
//
// Wrapped and guarded: the bundler inlines this file once per reference, and a
// page that loads it as a helmet script AND names it from an <x-import> gets two
// copies. Top-level `const` would throw "already declared" on the second copy and
// the element would never register, so the whole body is scoped and re-entry is a
// no-op.
if (!window.__afordalNeighborhoodMap) {
window.__afordalNeighborhoodMap = true;

const waitForLeaflet = () => new Promise((resolve, reject) => {
  if (window.L) return resolve(window.L);
  const t0 = Date.now();
  const tick = () => {
    if (window.L) return resolve(window.L);
    if (Date.now() - t0 > 12000) return reject(new Error('Leaflet did not load'));
    setTimeout(tick, 50);
  };
  tick();
});

const MI_PER_DEG = 69.0;
const milesBetween = (a, b, c, d) => {
  const dLat = (c - a) * MI_PER_DEG;
  const dLng = (d - b) * MI_PER_DEG * Math.cos((a + c) / 2 * Math.PI / 180);
  return Math.sqrt(dLat * dLat + dLng * dLng);
};

class NeighborhoodMap extends HTMLElement {
  static get observedAttributes() { return ['pois', 'lat', 'lng', 'label', 'focus', 'gestures']; }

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

  attributeChangedCallback() { if (this._map) this._draw(); }

  async _boot() {
    try { await waitForLeaflet(); } catch (e) { this._fallback(); return; }
    if (!this.isConnected) return;
    const L = window.L;
    // Full gesture set: drag, pinch-zoom, double-tap, keyboard. Wheel zoom is on
    // only for the full-screen map; inline it arms on click and disarms on exit
    // so scrolling the page over the map never hijacks the scroll.
    const free = this.getAttribute('gestures') === 'all';
    this._map = L.map(this._host, {
      zoomControl: true,
      dragging: true,
      touchZoom: true,
      doubleClickZoom: true,
      keyboard: true,
      tap: true,
      bounceAtZoomLimits: false,
      scrollWheelZoom: free,
      attributionControl: true
    }).setView([this._lat(), this._lng()], 15);
    if (!free) {
      this._host.addEventListener('click', () => this._map.scrollWheelZoom.enable());
      this._host.addEventListener('mouseleave', () => this._map.scrollWheelZoom.disable());
    }
    L.control.zoom({ position: 'topright' }).addTo(this._map);
    this._map.zoomControl.remove();
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this._map);
    this._layer = L.layerGroup().addTo(this._map);
    this._draw();
    setTimeout(() => this._map && this._map.invalidateSize(), 60);
  }

  _fallback() {
    this._host.innerHTML = '<div style="width:100%; height:100%; display:flex; align-items:center; '
      + 'justify-content:center; font-family:\'Nunito Sans\', sans-serif; font-size:13px; color:#595657; '
      + 'background:repeating-linear-gradient(0deg,#E8EDF2 0 38px,#DDE3EC 38px 39px),'
      + 'repeating-linear-gradient(90deg,transparent 0 54px,#DDE3EC 54px 55px);">Map unavailable offline</div>';
  }

  _lat() { return parseFloat(this.getAttribute('lat')) || 30.3455; }
  _lng() { return parseFloat(this.getAttribute('lng')) || -81.6572; }
  _pois() {
    try { return JSON.parse(this.getAttribute('pois') || '[]'); } catch (e) { return []; }
  }
  _focus() { return this.getAttribute('focus') || ''; }

  _draw() {
    const L = window.L;
    if (!L || !this._layer) return;
    this._layer.clearLayers();
    const lat = this._lat(), lng = this._lng();

    const home = L.divIcon({
      className: '',
      iconSize: [38, 38], iconAnchor: [19, 19],
      html: '<div style="width:38px; height:38px; border-radius:999px; background:#0063E9; border:3px solid #FFFFFF; '
        + 'box-shadow:0 6px 16px rgba(0,0,0,.28); display:flex; align-items:center; justify-content:center;">'
        + '<span class="ms" style="font-size:20px; color:#FFFFFF;">home</span></div>'
    });
    L.marker([lat, lng], { icon: home, zIndexOffset: 1000 })
      .addTo(this._layer)
      .bindPopup('<b>' + (this.getAttribute('label') || 'This home') + '</b>');

    const pts = [[lat, lng]];
    const focus = this._focus();
    let focused = null;
    this._pois().forEach(p => {
      const on = !!focus && p.name === focus;
      const size = on ? 42 : 30;
      const icon = L.divIcon({
        className: '',
        iconSize: [size, size], iconAnchor: [size / 2, size / 2],
        html: '<div style="width:' + size + 'px; height:' + size + 'px; border-radius:999px; background:'
          + (on ? '#0063E9' : '#FFFFFF') + '; border:' + (on ? '3px solid #FFFFFF' : '2px solid #0063E9')
          + '; box-shadow:0 ' + (on ? '8px 24px rgba(108,154,208,.52)' : '2px 6px rgba(0,0,0,.18)')
          + '; display:flex; align-items:center; justify-content:center;">'
          + '<span class="ms" style="font-size:' + (on ? 22 : 16) + 'px; color:'
          + (on ? '#FFFFFF' : '#0063E9') + ';">' + (p.icon || 'place') + '</span></div>'
      });
      const m = L.marker([p.lat, p.lng], { icon, zIndexOffset: on ? 900 : 0 })
        .addTo(this._layer)
        .bindPopup('<b>' + p.name + '</b><br>' + (p.kind || ''));
      if (on) focused = m;
      if (milesBetween(lat, lng, p.lat, p.lng) <= 3) pts.push([p.lat, p.lng]);
    });

    if (focused) {
      // fly straight to the pin so the selection reads instantly, then open it
      this._map.flyTo(focused.getLatLng(), Math.max(this._map.getZoom(), 16), { duration: 0.55 });
      this._map.once('moveend', () => { try { focused.openPopup(); } catch (e) {} });
      focused.openPopup();
    } else if (pts.length > 1) {
      this._map.fitBounds(L.latLngBounds(pts).pad(0.18), { maxZoom: 15, animate: false });
    }
  }
}

if (!customElements.get('neighborhood-map')) {
  customElements.define('neighborhood-map', NeighborhoodMap);
}

} // end re-entry guard
