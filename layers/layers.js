var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_lot11_1 = new ol.format.GeoJSON();
var features_lot11_1 = format_lot11_1.readFeatures(json_lot11_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lot11_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lot11_1.addFeatures(features_lot11_1);
var lyr_lot11_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lot11_1, 
                style: style_lot11_1,
                popuplayertitle: 'lot 11',
                interactive: true,
                title: '<img src="styles/legend/lot11_1.png" /> lot 11'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_lot11_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_lot11_1];
lyr_lot11_1.set('fieldAliases', {'NO_LOT': 'NO_LOT', 'AREA': 'AREA', 'TSP 1 — ha': 'TSP 1 — ha', 'TSP 1 — _1': 'TSP 1 — _1', 'TSP 1 — pe': 'TSP 1 — pe', 'NOM_LOT': 'NOM_LOT', 'layer': 'layer', 'path': 'path', });
lyr_lot11_1.set('fieldImages', {'NO_LOT': 'TextEdit', 'AREA': 'TextEdit', 'TSP 1 — ha': 'TextEdit', 'TSP 1 — _1': 'TextEdit', 'TSP 1 — pe': 'TextEdit', 'NOM_LOT': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_lot11_1.set('fieldLabels', {'NO_LOT': 'header label - visible with data', 'AREA': 'header label - visible with data', 'TSP 1 — ha': 'hidden field', 'TSP 1 — _1': 'hidden field', 'TSP 1 — pe': 'header label - visible with data', 'NOM_LOT': 'no label', 'layer': 'inline label - visible with data', 'path': 'hidden field', });
lyr_lot11_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});