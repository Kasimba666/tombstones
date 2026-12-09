import Vuex from 'vuex';
// import createPersistedState from 'vuex-persistedstate';
// import fromFileJSON from "@/data/Epigraphy_2023_3857.json";
//import fromFileJSON from "@/data/Tatarstones_all_3857_2023_2024_2025_2026_3857_2.json";
import fromFileJSON from "@/data/Tatarstones_all_3857_2023_2024_2025_2026_3857_3.json";
//import imagePaths from "@/data/images_tombstones_2023_2024_2025_2026.csv";
import imagePaths from "@/data/images_tombstones_2023_2024_2025_2026_1.csv";
import publicationsRaw from "@/data/publications.csv?raw";
// import imagePaths from "@/data/images_tombstones_2023.csv";
// import fromFileBorder from "@/data/border_pgm_3857.json";
// import imagePaths from "raw-loader!@/data/images_empty.csv";

const smallImgPath = '300px/';
const largeImgPath = 'large/';
export default new Vuex.Store({
    state: {
        scheme: [
            {
                attrName: 'id',
                title: 'id',
                inTable: 1,
                inCards: 1,
                colSize: 0.8,
                inDetails: 1,
                inMap: 1,
                filterType: 'none',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'name',
                title: 'Наименование',
                inTable: 1,
                colSize: 2,
                inCards: 1,
                inDetails: 1,
                inMap: 1,
                filterType: 'input',
                parentValueFrom: null,
                sortable: 1,
            },
            {
                attrName: 'subject',
                title: 'Регион',
                inTable: 1,
                colSize: 1.5,
                inCards: 1,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 1,
            },
            {
                attrName: 'admin',
                title: 'Район',
                inTable: 1,
                colSize: 1.5,
                inCards: 1,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: 'subject',
                sortable: 1,
            },
            {
                attrName: 'local',
                title: 'Нас.пункт',
                inTable: 1,
                colSize: 1.5,
                inCards: 1,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: 'admin',
                sortable: 1,
            },
            {
                attrName: 'date',
                title: 'Век',
                inTable: 1,
                colSize: 1,
                inCards: 1,
                inDetails: 1,
                inMap: 1,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 1,
            },
            {
                attrName: 'type',
                title: 'Тип',
                inTable: 1,
                colSize: 1,
                inCards: 1,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'font',
                title: 'Шрифт',
                inTable: 1,
                colSize: 1,
                inCards: 1,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'sizes',
                composite: {children: ['depth', 'width', 'height'], delimiter: 'x'},
                title: 'ГxШxВ, см',
                inTable: 1,
                colSize: 1,
                inCards: 1,
                inDetails: 1,
                inMap: 0,
                filterType: 'none',
                parentValueFrom: null,
                sortable: 0,
            },

            {
                attrName: 'front',
                title: 'Лицевая сторона',
                inTable: 0,
                colSize: 1,
                inCards: 0,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'whole',
                title: 'Целый',
                inTable: 1,
                colSize: 0.8,
                inCards: 0,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'place',
                title: 'Место',
                inTable: 1,
                colSize: 1,
                inCards: 0,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'position',
                title: 'Положение',
                inTable: 1,
                colSize: 1,
                inCards: 0,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'save_rank',
                title: 'Состояние, в баллах',
                sortTitle: 'Состояние', //название пункта в списке сортировки
                inTable: 1,
                colSize: 0.8,
                inCards: 1,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 1,
            },
            {
                attrName: 'year',
                title: 'Год',
                inTable: 1,
                colSize: 1,
                inCards: 1,
                inDetails: 1,
                inMap: 1,
                filterType: 'none',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'ornament',
                title: 'Орнамент',
                inTable: 1,
                colSize: 1,
                inCards: 1,
                inDetails: 1,
                inMap: 1,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'person',
                title: 'Персона',
                inTable: 0,
                colSize: 0,
                inCards: 0,
                inDetails: 1,
                inMap: 1,
                filterType: 'none',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'gender',
                title: 'Пол',
                inTable: 1,
                colSize: 0.7,
                inCards: 1,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'description',
                title: 'Описание',
                inTable: 0,
                colSize: 0,
                inCards: 0,
                inDetails: 1,
                inMap: 0,
                filterType: 'none',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'text',
                title: 'Надпись',
                inTable: 0,
                colSize: 0,
                inCards: 0,
                inDetails: 1,
                inMap: 0,
                filterType: 'none',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'depth',
                title: 'Глубина, см',
                inTable: 0,
                colSize: 1,
                inCards: 0,
                inDetails: 0,
                inMap: 0,
                filterType: 'range',
                parentValueFrom: null,
                sortable: 1,
            },
            {
                attrName: 'width',
                title: 'Ширина, см',
                inTable: 0,
                colSize: 1,
                inCards: 0,
                inDetails: 0,
                inMap: 0,
                filterType: 'range',
                parentValueFrom: null,
                sortable: 1,
            },
            {
                attrName: 'height',
                title: 'Высота, см',
                inTable: 0,
                colSize: 1,
                inCards: 0,
                inDetails: 0,
                inMap: 0,
                filterType: 'range',
                parentValueFrom: null,
                sortable: 1,
            },
            {
                attrName: 'sketchfab',
                title: '3d',
                inTable: 0,
                colSize: 0,
                inCards: 0,
                inDetails: 1,
                inMap: 0,
                filterType: 'none',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'coordinates',
                title: 'Координаты',
                inTable: 0,
                colSize: 1,
                inCards: 0,
                inDetails: 1,
                inMap: 0,
                filterType: 'none',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'museefication',
                title: 'Музеефикация',
                inTable: 0,
                colSize: 0,
                inCards: 0,
                inDetails: 1,
                inMap: 0,
                filterType: 'select',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'code',
                title: 'Шифр',
                inTable: 1,
                colSize: 1,
                inCards: 1,
                inDetails: 1,
                inMap: 0,
                filterType: 'none',
                parentValueFrom: null,
                sortable: 0,
            },
            {
                attrName: 'year_research',
                title: 'Обследование',
                inTable: 1,
                colSize: 0.8,
                inCards: 1,
                inDetails: 1,
                inMap: 0,
                filterType: 'range',
                parentValueFrom: null,
                sortable: 1,
            },
        ],
        geojson: null,
        imgs: [],
        publications: [],
        filtersValues: [],
        selectedTypes: [],
        selectedAuthors: [],
        sortingValues: {attrName: 'name', direction: 'asc'},
        currentID: '',
        dataViewMode: 'mosaic', //режим просмотра данных: 'mosaic' - мозаика, 'list' - список, 'table' - таблица
        mapViewMode: 'default',
        timelineRange: [1000, 2025],
        // geofeatures: [],
    },
    getters: {
        //фильтры построены на основе схемы, справочники для фильтров пересчитываются с учётом выбранных значений других фильтров
        filters: (state) => {
            if (!!state.geojson) {
                const applyOtherFilters = (features, excludeAttrName) => {
                    return features.filter(feature => {
                        for (const fv of state.filtersValues) {
                            if (fv.attrName === excludeAttrName) continue;
                            if (fv.type === 'select' && fv.value && fv.value.length > 0) {
                                if (!fv.value.includes(feature.properties[fv.attrName])) return false;
                            }
                            if (fv.type === 'input' && fv.value != null && fv.value !== '') {
                                const propVal = (feature.properties[fv.attrName] != null ? feature.properties[fv.attrName] : '').toString().toLowerCase();
                                if (!propVal.includes(fv.value.toString().toLowerCase())) return false;
                            }
                            if (fv.type === 'range' && fv.value && fv.value.notNull) {
                                const propVal = feature.properties[fv.attrName];
                                if (propVal == null || propVal < fv.value.range[0] || propVal > fv.value.range[1]) return false;
                            }
                        }
                        return true;
                    });
                };
                let newFilters = [];
                state.scheme.forEach((attr) => {
                    if (!state.geojson.features[0].properties.hasOwnProperty(attr.attrName)) {
                        return
                    };
                    if (attr.filterType === 'input') {
                        newFilters.push({
                            attrName: attr.attrName,
                            title: attr.title,
                            type: 'input',
                        });
                    }
                    if (attr.filterType === 'select') {
                        const filtered = applyOtherFilters(state.geojson.features, attr.attrName);
                        let listValues = [];
                        filtered.forEach(feature => {
                            if (feature.properties[attr.attrName] != null && feature.properties[attr.attrName] != '' && !listValues.map((v) => {
                                return v.value
                            }).includes(feature.properties[attr.attrName])) {
                                let newParentValue = null;
                                if (attr.parentValueFrom != null) {
                                    if (feature.properties[attr.parentValueFrom] != null && feature.properties[attr.parentValueFrom] != '') {
                                        newParentValue = feature.properties[attr.parentValueFrom];
                                    }
                                }

                                listValues.push({
                                    value: feature.properties[attr.attrName],
                                    parentValue: newParentValue
                                });
                            }
                        });
                        newFilters.push({
                            attrName: attr.attrName,
                            attrParent: attr.parentValueFrom,
                            title: attr.title,
                            type: 'select',
                            listValues: listValues.sort()
                        });
                    }//select
                    if (attr.filterType === 'range') {
                        const filtered = applyOtherFilters(state.geojson.features, attr.attrName);
                        let allValues=[];
                        filtered.forEach((feature)=>{
                            let value=feature.properties[attr.attrName];
                            if (!!value) allValues.push(value);
                        });
                        let listValues = allValues.length ? [Math.min(...allValues), Math.max(...allValues)] : [0, 0];
                        newFilters.push({
                            attrName: attr.attrName,
                            title: attr.title,
                            type: 'range',
                            listValues: listValues
                        });
                    }
                });
                return newFilters;
            }
        },
        filteredGeojson: (state) => {//на основе значений фильтров
            if (!!state.geojson) {
                let newFeatures = [];
                state.geojson.features.forEach((item) => {
                    //проверить item на соответствие значениям фильтров
                    let filterPass = true;
                    state.filtersValues.forEach((fV) => {
                        if (fV.type === 'select') {
                            if (fV.value && fV.value.length > 0 && !fV.value.includes(item.properties[fV.attrName])) filterPass = false;
                        }
                    if (fV.type === 'range') {
                        if (!(!fV.value && fV.value.range?.length === 0 || !fV.value.notNull || ((fV.value?.range?.[0] <= item.properties[fV.attrName]) && (item.properties[fV.attrName] <= fV.value?.range?.[1])))) filterPass = false;
                    }
                        if (fV.type === 'input') {
                            if (!((fV.value === null) || (fV.value === '') ||
                                ((item.properties[fV.attrName] !== null ? item.properties[fV.attrName] : '').toString().toLowerCase().includes((fV.value !== null ? fV.value : '').toString().toLowerCase(), 0)))
) filterPass = false;
                        }

                    });
                    //сформировать отфильтрованный geojson
                    if (filterPass) {
                        newFeatures.push({
                            type: item.type,
                            properties: item.properties,
                            geometry: item.geometry,
                        });
                    }
                })
                return {
                    type: state.geojson.type,
                    name: state.geojson.name,
                    crs: state.geojson.crs,
                    features: newFeatures.sort((a, b) => {
                        const direction = state.sortingValues['direction'] === 'asc' ? 1 : -1;
                        const valueA = a.properties[state.sortingValues['attrName']];
                        const valueB = b.properties[state.sortingValues['attrName']];
                        //пустые значения всегда в конце списка
                        const emptyA = valueA === null || valueA === undefined || valueA === '';
                        const emptyB = valueB === null || valueB === undefined || valueB === '';
                        if (emptyA || emptyB) return emptyA === emptyB ? 0 : (emptyA ? 1 : -1);
                        return direction * (valueA > valueB ? 1 : -1);
                    }),
                }
            }
        },
        filteredImagesCards: (state, getters) => {
            let IDs = getters.filteredGeojson?.features.map(v => v.properties.id.toString());
            return state.imgs.filter(v => IDs.includes(v.id) && v['category'] === 'cards').map((v) => {
                return {
                    id: v.id,
                    img: {
                        small: `/assets/img/${v['path']}/${smallImgPath}${v['filename']}`,
                        large: `/assets/img/${v['path']}/${largeImgPath}${v['filename']}`,
                        // small: `@/assets/img/${v['path']}/${smallImgPath}${v['filename']}`,
                        // large: `@/assets/img/${v['path']}/${largeImgPath}${v['filename']}`,
                    }
                }
            });
        },
        detailsImgsByCategoriesByID: (state) => (id) => {
            if (!!state.imgs && state.imgs.length > 0) {
                let imgsObj = state.imgs.filter(v=>''+v.id === ''+id);
                return [...new Set(imgsObj.map(v => {
                    return v['category']
                }))]
                    .map((v) => {
                        return {
                            category: v, categoryTitle: imgsObj.filter((w) => {
                                if (w['category'] === v) {
                                    return w
                                }
                            })[0]['category_title'], imgs: imgsObj.filter((w) => {
                                if (w['category'] === v) {
                                    return w
                                }
                            }).sort((a, b) => {
                                return (a['order'] > b['order']) ? 1 : -1
                            }).map((s) => {
                                return {
                                    label: s['caption'],
                                    small: `/assets/img/${s['path']}/${smallImgPath}${s['filename']}`,
                                    large: `/assets/img/${s['path']}/${largeImgPath}${s['filename']}`
                                    // small: `@/assets/img/${s['path']}/${smallImgPath}${s['filename']}`,
                                    // large: `@/assets/img/${s['path']}/${largeImgPath}${s['filename']}`

                                }
                            })
                        }
                    })
            } else {
                return null
            }
        },
        detailsGeojsonByID: (state) => (id) => {
            let tempDetails = [];
            let findedFeature = state.geojson?.features.find(v => '' + v.properties.id === '' + id);
            if (!findedFeature) return null;
            state.scheme.forEach((item) => {
                if (item.inDetails === 1) {
                    if (item.hasOwnProperty('composite')) {
                        let result = [];
                        item.composite.children.forEach(v=> {if (!!findedFeature.properties[v])
                            result.push(findedFeature.properties[v])
                        });

                        tempDetails.push({
                            attrName: item.attrName,
                            titleName: item.title,
                            value: result.join(item.composite.delimiter)
                        });
                    } else {
                        tempDetails.push({
                            attrName: item.attrName,
                            titleName: item.title,
                            value: findedFeature.properties[item.attrName]
                        });
                    }
                }
            });
            return tempDetails
        },
        currentFeature(state, getters) {
            if (!state.currentID || !getters.filteredGeojson.features || getters.filteredGeojson.features.length === 0 || !getters.filteredGeojson.features[0]) return null;

            let newFeature = getters.filteredGeojson.features.find(v => ''+v.properties.id.toString() === state.currentID.toString());
            if (!!newFeature) {
                return {
                    type: getters.filteredGeojson.type,
                    name: getters.filteredGeojson.name,
                    crs: getters.filteredGeojson.crs,
                    features: [getters.filteredGeojson.features.find(v => v.properties.id === state.currentID)],
                }
            } else {
                return null
            }
        },
        oneFeatureForMaps(state, getters) {
            if (!!getters.currentFeature) {
                let newProperties = {};
                state.scheme.forEach((item) => {
                    if (item.inMap === 1) {
                        newProperties[item.attrName] = getters.currentFeature.features[0].properties[item.attrName];
                    }
                });
                return {
                    type: getters.currentFeature.type,
                    name: getters.currentFeature.name,
                    crs: getters.currentFeature.crs,
                    features: [{
                        type: getters.currentFeature.features[0].type,
                        properties: newProperties,
                        geometry: getters.currentFeature.features[0].geometry,
                    }],
                }
            } else return null
        },
        collectionFeaturesForMaps(state, getters) {
            if (!!getters.filteredGeojson && !!getters.filteredGeojson.features) {
                let newFeatures = getters.filteredGeojson.features.map((feature) => {
                    let newProperties = {};
                    state.scheme.forEach((item) => {
                        if (item.inMap === 1) {
                            newProperties[item.attrName] = feature.properties[item.attrName];
                        }
                    });
                    return {
                        type: feature.type,
                        properties: newProperties,
                        geometry: feature.geometry,
                    }
                });
                return newFeatures.length>0 ? {
                    type: getters.filteredGeojson.type,
                    name: getters.filteredGeojson.name,
                    crs: getters.filteredGeojson.crs,
                    features: newFeatures,
                    // features: !!getters.oneFeatureForMaps ? newFeatures.filter(v=>v.properties.id !== getters.oneFeatureForMaps.features?.[0].properties?.id) : newFeatures,
                } : null
            }
        },
        getURLQueryJSON(state, commit) {
            let filters = {};
            state.filtersValues.forEach((v)=>{
                if (v.type === 'select') {
                    if (v.value && v.value.length > 0) filters[v.attrName] = v.value;
                } else if (v.type === 'input') {
                    if (v.value != null && v.value !== '') filters[v.attrName] = v.value;
                } else if (v.type === 'range') {
                    if (v.value && v.value.notNull) filters[v.attrName] = v.value;
                }
            });
            if (Object.keys(state.sortingValues).length===0) commit('setSortingValues', {attrName: 'name', direction: 'asc'});
            let sortName = state.sortingValues.attrName;
            let sortDirection = state.sortingValues.direction;
            let order={};
            order[sortName] = sortDirection;
            return {filters: JSON.stringify(filters), order: JSON.stringify(order), view: state.dataViewMode};
        },


},
    mutations: {
        setGeojson(state, v) {
            state.geojson = v
        },
        setImgs(state, v) {
            state.imgs = v
        },
        setPublications(state, v) {
            state.publications = v;
        },
        setFiltersValues(state, v) {
            state.filtersValues = v;
        },
        setSortingValues(state, v) {
            // state.sortingValues = v;
            setTimeout(()=>state.sortingValues = v, 50);

        },
        setCurrentID(state, v) {
            state.currentID = v;
        },
        setSelectedTypes(state, v) {
            state.selectedTypes = v;
        },
        setSelectedAuthors(state, v) {
            state.selectedAuthors = v;
        },
        setDataViewMode(state, v) {
            state.dataViewMode = v;
        },
        setMapViewMode(state, v) {
            state.mapViewMode = v;
        },
        setTimelineRange(state, v) {
            state.timelineRange = v;
        },
        setFromURLQuery(state, v) {
            if (!!v.view && ['mosaic', 'list', 'table'].includes(v.view)) {
                state.dataViewMode = v.view;
            }
            let filters = JSON.parse(v.filters);
            let order = JSON.parse(v.order);
            if (!!filters && Object.keys(filters).length>0) {
                state.filtersValues.forEach((w) => {
                    if (filters.hasOwnProperty(w.attrName)) {
                        let val = filters[w.attrName];
                        if (w.type === 'select') {
                            w.value = Array.isArray(val) ? val : (val === 'all' ? [] : [val]);
                        } else {
                            w.value = val;
                        }
                    }
                });
            }else{
            //поставить исходные значения
            }
            if (!!order && Object.keys(order).length>0) {
                state.sortingValues.attrName = Object.keys(order)[0];
                state.sortingValues.direction = Object.values(order)[0];
            }else{
            //поставить исходные значения
                console.log('setFromURLQuery нет значений сортировки');
                state.sortingValues = {attrName: 'name', direction: 'asc'};
            }
        },
        // addGeofeature(state, v) {
        //     state.geofeatures.push(v);
        // },

    },
    actions: {
        loadObjsStore({commit}) {
            try {
                let newGeojson = fromFileJSON;
                // привести все имена атрибутов объекта properties к lower case
                newGeojson.features = newGeojson.features.map((v) => {
                    return {
                        type: v.type,
                        properties: Object.fromEntries(Object.entries(v.properties).map(([key, value]) => {
                            return [key.toLowerCase(), value]
                        })),
                        geometry: v.geometry,
                    }
                });
                //перевести все id к string
                newGeojson.features.forEach(v=>{
                    v.properties.id = v.properties.id.toString()
                });
                commit('setGeojson', newGeojson);
            } catch (e) {
                alert('Ошибка загрузки файла');
            }

        },
        loadImagesCSV({commit}) {
            let titles=Object.keys(imagePaths[0])[0].split(';');
            let lines = imagePaths.map((v=>Object.values(v)[0]));
            if (lines.length > 1) {
                let newImgs = [];
                lines.forEach((v) => {
                    let img = {};
                    if (v.replaceAll(' ', '') != '') {
                        let line = v.split(';');
                        for (let i = 0; i < line.length; i++) {
                            img[titles[i].toLowerCase()] = line[i];
                        }
                        newImgs.push(img);
                    }
                });
                commit('setImgs', newImgs);
            }
        },
        //публикации загружаются из csv с разделителем ";" как сырой текст (?raw) и парсятся вручную,
        //т.к. плагин dsv разрезал бы поля authors по запятым
        loadPublicationsCSV({commit}) {
            try {
                let lines = publicationsRaw.replace(/^\uFEFF/, '').split(/\r?\n/).filter((v) => v.replaceAll(' ', '') != '');
                if (lines.length > 1) {
                    let titles = lines[0].split(';').map((v) => v.toLowerCase());
                    let newPublications = [];
                    lines.slice(1).forEach((line) => {
                        let cells = line.split(';');
                        let publication = {};
                        titles.forEach((title, i) => {
                            //нормализация NFC: excel может сохранять "й"/"Й" как "и"+U+0306,
                            //тогда имя файла не совпадёт с файлом на диске
                            publication[title] = (cells[i] ?? '').normalize('NFC');
                        });
                        newPublications.push(publication);
                    });
                    commit('setPublications', newPublications);
                }
            } catch (e) {
                alert('Ошибка загрузки файла публикаций');
            }
        },
        setSelectedTypes({commit}, types) {
            commit('setSelectedTypes', types);
        },
        setSelectedAuthors({commit}, authors) {
            commit('setSelectedAuthors', authors);
        },
        initFiltersValues({state, getters, dispatch}) {
            if (!!getters.filters && state.filtersValues.length===0) {
                dispatch('clearFiltersValues');
            }
        },
        clearFiltersValues({commit, getters}) {
                commit('setFiltersValues', getters.filters.map((v) => {
                    let newValue = null;
                    if (v.type==='input') newValue = '';
                    if (v.type==='select') newValue = [];
                    if (v.type==='range') newValue = {notNull: false, range: [v.listValues[0], v.listValues[1]]};
                    return {attrName: v.attrName, type: v.type, value: newValue}
                }));
        },
        initSortingValues({state, commit}) {
            if (Object.keys(state.sortingValues).length===0) commit('setSortingValues', {attrName: 'name', direction: 'asc'});
        },
        // initGeofeatures({commit}) {
        //     try {
        //         commit('addGeofeature', fromFileBorder);
        //     } catch (e) {
        //         alert('Ошибка загрузки файла');
        //     }
        // },
    },
    modules: {},
    // plugins: [createPersistedState({key: 'spatialObjs', paths: ['filtersValues', 'sortingValues']})],
    namespaced: true,
})


