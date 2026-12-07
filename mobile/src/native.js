// Ponte entre as telas web e os recursos do aparelho. Só é incluída no app instalado.
import { Capacitor } from '@capacitor/core';
import { Browser } from '@capacitor/browser';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { BackgroundGeolocation } from '@capgo/background-geolocation';

if (Capacitor.isNativePlatform()) {
  let fila = Promise.resolve();
  window.Native = {
    versao: __VERSAO__,
    open: url => Browser.open({ url }),
    iniciarGps(ok, erro) {
      fila = fila.then(() => BackgroundGeolocation.start({
        backgroundTitle: 'Achei Aventura: navegando',
        backgroundMessage: 'Gravando seu percurso. Toque em Parar no app para encerrar.',
        requestPermissions: true,
        stale: false,
        distanceFilter: 3
      }, (p, e) => {
        if (e) return erro({ code: e.code === 'NOT_AUTHORIZED' ? 1 : 2 });
        // Mesmo formato do GPS do navegador.
        ok({ timestamp: p.time ?? Date.now(), coords: { latitude: p.latitude, longitude: p.longitude, accuracy: p.accuracy, altitude: p.altitude, speed: p.speed } });
      })).catch(() => erro({ code: 2 }));
      return 1;
    },
    pararGps() { fila = fila.then(() => BackgroundGeolocation.stop()).catch(() => {}); },
    async compartilhar(nome, texto) {
      const { uri } = await Filesystem.writeFile({ path: nome, data: texto, directory: Directory.Cache, encoding: Encoding.UTF8 });
      await Share.share({ title: nome, files: [uri] });
    }
  };
}
