var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_perairan_1 = new ol.format.GeoJSON();
var features_perairan_1 = format_perairan_1.readFeatures(json_perairan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_perairan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_perairan_1.addFeatures(features_perairan_1);
var lyr_perairan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_perairan_1, 
                style: style_perairan_1,
                popuplayertitle: 'perairan',
                interactive: true,
                title: '<img src="styles/legend/perairan_1.png" /> perairan'
            });
var format_jatimmap_kabupaten_indonesia_2 = new ol.format.GeoJSON();
var features_jatimmap_kabupaten_indonesia_2 = format_jatimmap_kabupaten_indonesia_2.readFeatures(json_jatimmap_kabupaten_indonesia_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jatimmap_kabupaten_indonesia_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jatimmap_kabupaten_indonesia_2.addFeatures(features_jatimmap_kabupaten_indonesia_2);
var lyr_jatimmap_kabupaten_indonesia_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jatimmap_kabupaten_indonesia_2, 
                style: style_jatimmap_kabupaten_indonesia_2,
                popuplayertitle: 'jatim — map_kabupaten_indonesia',
                interactive: true,
    title: 'jatim — map_kabupaten_indonesia<br />\
    <img src="styles/legend/jatimmap_kabupaten_indonesia_2_0.png" /> Rendah<br />\
    <img src="styles/legend/jatimmap_kabupaten_indonesia_2_1.png" /> Sedang<br />\
    <img src="styles/legend/jatimmap_kabupaten_indonesia_2_2.png" /> Tinggi<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_perairan_1.setVisible(true);lyr_jatimmap_kabupaten_indonesia_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_perairan_1,lyr_jatimmap_kabupaten_indonesia_2];
lyr_perairan_1.set('fieldAliases', {'fid': 'fid', 'UPDATED_DA': 'UPDATED_DA', 'ID_STATPUB': 'ID_STATPUB', 'STATPUB': 'STATPUB', 'ID_STATPEM': 'ID_STATPEM', 'STATPEM': 'STATPEM', 'ID_STATUS': 'ID_STATUS', 'STATUS': 'STATUS', 'ID_TOPONIM': 'ID_TOPONIM', 'JENIS_TOPO': 'JENIS_TOPO', 'ZONAUTM': 'ZONAUTM', 'NLP': 'NLP', 'ID_KLSTPN': 'ID_KLSTPN', 'KLSTPN': 'KLSTPN', 'LCODE': 'LCODE', 'ID_UNSUR': 'ID_UNSUR', 'FTYPE': 'FTYPE', 'NAMLOK': 'NAMLOK', 'NAMSPE': 'NAMSPE', 'NAMMAP': 'NAMMAP', 'Titik_Dasa': 'Titik_Dasa', 'NAMGAZ': 'NAMGAZ', 'ALIAS': 'ALIAS', 'ASLBHS': 'ASLBHS', 'ARTINAM': 'ARTINAM', 'SJHNAM': 'SJHNAM', 'NAMBEF': 'NAMBEF', 'NAMREC': 'NAMREC', 'UCAPAN': 'UCAPAN', 'EJAAN': 'EJAAN', 'KOORDINAT1': 'KOORDINAT1', 'KOORDX': 'KOORDX', 'KOORDY': 'KOORDY', 'KOORDINAT2': 'KOORDINAT2', 'KOORDX2': 'KOORDX2', 'KOORDY2': 'KOORDY2', 'ELEVASI': 'ELEVASI', 'AKURASI': 'AKURASI', 'NEGARA': 'NEGARA', 'ID_LINGKUP': 'ID_LINGKUP', 'LINGKUP': 'LINGKUP', 'ID_WILAYAH': 'ID_WILAYAH', 'ID_WADMPR': 'ID_WADMPR', 'WADMPR': 'WADMPR', 'ID_WADMKK': 'ID_WADMKK', 'WADMKK': 'WADMKK', 'ID_WADMKC': 'ID_WADMKC', 'WADMKC': 'WADMKC', 'ID_WADMKD': 'ID_WADMKD', 'WADMKD': 'WADMKD', 'KSURVEYOR': 'KSURVEYOR', 'NSURVEYOR': 'NSURVEYOR', 'NARSUM': 'NARSUM', 'TGLSURVEI': 'TGLSURVEI', 'SUMBER': 'SUMBER', 'REMARK': 'REMARK', 'FOTO1': 'FOTO1', 'FOTO2': 'FOTO2', 'FOTO3': 'FOTO3', 'FOTO4': 'FOTO4', 'SKETSA': 'SKETSA', 'REKAMAN1': 'REKAMAN1', 'REKAMAN2': 'REKAMAN2', 'B_BOX': 'B_BOX', 'CREATED_BY': 'CREATED_BY', 'PENDATAAN_': 'PENDATAAN_', 'KET_PPKT': 'KET_PPKT', });
lyr_jatimmap_kabupaten_indonesia_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'SHAPE.AREA': 'SHAPE.AREA', 'SHAPE.LEN': 'SHAPE.LEN', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_WILAYAH': 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_WILAYAH', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_L': 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_L', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_P': 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_P', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_JML': 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_JML', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_STATUS': 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_STATUS', });
lyr_perairan_1.set('fieldImages', {'fid': '', 'UPDATED_DA': '', 'ID_STATPUB': '', 'STATPUB': '', 'ID_STATPEM': '', 'STATPEM': '', 'ID_STATUS': '', 'STATUS': '', 'ID_TOPONIM': '', 'JENIS_TOPO': '', 'ZONAUTM': '', 'NLP': '', 'ID_KLSTPN': '', 'KLSTPN': '', 'LCODE': '', 'ID_UNSUR': '', 'FTYPE': '', 'NAMLOK': '', 'NAMSPE': '', 'NAMMAP': '', 'Titik_Dasa': '', 'NAMGAZ': '', 'ALIAS': '', 'ASLBHS': '', 'ARTINAM': '', 'SJHNAM': '', 'NAMBEF': '', 'NAMREC': '', 'UCAPAN': '', 'EJAAN': '', 'KOORDINAT1': '', 'KOORDX': '', 'KOORDY': '', 'KOORDINAT2': '', 'KOORDX2': '', 'KOORDY2': '', 'ELEVASI': '', 'AKURASI': '', 'NEGARA': '', 'ID_LINGKUP': '', 'LINGKUP': '', 'ID_WILAYAH': '', 'ID_WADMPR': '', 'WADMPR': '', 'ID_WADMKK': '', 'WADMKK': '', 'ID_WADMKC': '', 'WADMKC': '', 'ID_WADMKD': '', 'WADMKD': '', 'KSURVEYOR': '', 'NSURVEYOR': '', 'NARSUM': '', 'TGLSURVEI': '', 'SUMBER': '', 'REMARK': '', 'FOTO1': '', 'FOTO2': '', 'FOTO3': '', 'FOTO4': '', 'SKETSA': '', 'REKAMAN1': '', 'REKAMAN2': '', 'B_BOX': '', 'CREATED_BY': '', 'PENDATAAN_': '', 'KET_PPKT': '', });
lyr_jatimmap_kabupaten_indonesia_2.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'SHAPE.AREA': 'TextEdit', 'SHAPE.LEN': 'TextEdit', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_WILAYAH': 'TextEdit', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_L': 'TextEdit', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_P': 'TextEdit', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_JML': 'TextEdit', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_STATUS': 'TextEdit', });
lyr_perairan_1.set('fieldLabels', {'fid': 'no label', 'UPDATED_DA': 'no label', 'ID_STATPUB': 'no label', 'STATPUB': 'no label', 'ID_STATPEM': 'no label', 'STATPEM': 'no label', 'ID_STATUS': 'no label', 'STATUS': 'no label', 'ID_TOPONIM': 'no label', 'JENIS_TOPO': 'no label', 'ZONAUTM': 'no label', 'NLP': 'no label', 'ID_KLSTPN': 'no label', 'KLSTPN': 'no label', 'LCODE': 'no label', 'ID_UNSUR': 'no label', 'FTYPE': 'no label', 'NAMLOK': 'no label', 'NAMSPE': 'no label', 'NAMMAP': 'no label', 'Titik_Dasa': 'no label', 'NAMGAZ': 'no label', 'ALIAS': 'no label', 'ASLBHS': 'no label', 'ARTINAM': 'no label', 'SJHNAM': 'no label', 'NAMBEF': 'no label', 'NAMREC': 'no label', 'UCAPAN': 'no label', 'EJAAN': 'no label', 'KOORDINAT1': 'no label', 'KOORDX': 'no label', 'KOORDY': 'no label', 'KOORDINAT2': 'no label', 'KOORDX2': 'no label', 'KOORDY2': 'no label', 'ELEVASI': 'no label', 'AKURASI': 'no label', 'NEGARA': 'no label', 'ID_LINGKUP': 'no label', 'LINGKUP': 'no label', 'ID_WILAYAH': 'no label', 'ID_WADMPR': 'no label', 'WADMPR': 'no label', 'ID_WADMKK': 'no label', 'WADMKK': 'no label', 'ID_WADMKC': 'no label', 'WADMKC': 'no label', 'ID_WADMKD': 'no label', 'WADMKD': 'no label', 'KSURVEYOR': 'no label', 'NSURVEYOR': 'no label', 'NARSUM': 'no label', 'TGLSURVEI': 'no label', 'SUMBER': 'no label', 'REMARK': 'no label', 'FOTO1': 'no label', 'FOTO2': 'no label', 'FOTO3': 'no label', 'FOTO4': 'no label', 'SKETSA': 'no label', 'REKAMAN1': 'no label', 'REKAMAN2': 'no label', 'B_BOX': 'no label', 'CREATED_BY': 'no label', 'PENDATAAN_': 'no label', 'KET_PPKT': 'no label', });
lyr_jatimmap_kabupaten_indonesia_2.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'header label - always visible', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'SHAPE.AREA': 'no label', 'SHAPE.LEN': 'no label', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_WILAYAH': 'no label', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_L': 'no label', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_P': 'no label', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_JML': 'no label', 'DATA JUMLAH PENDUDUK JATIM ALL kota (1)_STATUS': 'no label', });
lyr_jatimmap_kabupaten_indonesia_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});