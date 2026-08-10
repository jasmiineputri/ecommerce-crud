"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoresController = void 0;
var common_1 = require("@nestjs/common");
var jwt_auth_guard_1 = require("src/auth/jwt-auth.guard");
var roles_guard_1 = require("src/auth/roles.guard");
var roles_decorator_1 = require("src/auth/roles.decorator");
// Controller untuk mengelola toko (create, list, find)
var StoresController = function () {
    var _classDecorators = [(0, common_1.Controller)('stores')];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _instanceExtraInitializers = [];
    var _triggerMigration_decorators;
    var _createStore_decorators;
    var _getMyStore_decorators;
    var _getAllStores_decorators;
    var _getStoreProducts_decorators;
    var _getStoreDetail_decorators;
    var StoresController = _classThis = /** @class */ (function () {
        function StoresController_1(storesService, storeMigrationService, // Service untuk migrasi data lama
        productsService) {
            this.storesService = (__runInitializers(this, _instanceExtraInitializers), storesService);
            this.storeMigrationService = storeMigrationService;
            this.productsService = productsService;
            this.logger = new common_1.Logger(StoresController.name);
        }
        // POST /stores/migrate-data - Migrasi produk lama ke toko default
        // ENDPOINT SEMENTARA: Hapus setelah migrasi selesai
        StoresController_1.prototype.triggerMigration = function () {
            return __awaiter(this, void 0, void 0, function () {
                var result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            this.logger.log('Memicu migrasi produk lama ke toko default...');
                            return [4 /*yield*/, this.storeMigrationService.migrateOldProductsToDefaultStore()];
                        case 1:
                            result = _a.sent();
                            return [2 /*return*/, result];
                    }
                });
            });
        };
        // 2. 🛍️ ENDPOINT UNTUK SELLER (Membuat Toko Baru)
        // Endpoint: POST /api/stores
        StoresController_1.prototype.createStore = function (dto, req) {
            return __awaiter(this, void 0, void 0, function () {
                var sellerId;
                return __generator(this, function (_a) {
                    sellerId = req.user.id;
                    return [2 /*return*/, this.storesService.create(sellerId, dto)];
                });
            });
        };
        // 3. 🛍️ ENDPOINT SELLER (Melihat Toko Sendiri)
        // Endpoint: GET /api/stores/my - HARUS DI ATAS :id/products dan :slug
        StoresController_1.prototype.getMyStore = function (req) {
            return __awaiter(this, void 0, void 0, function () {
                var sellerId;
                return __generator(this, function (_a) {
                    sellerId = req.user.id;
                    return [2 /*return*/, this.storesService.findBySeller(sellerId)];
                });
            });
        };
        // 4. 🌐 ENDPOINT PUBLIK (Melihat Semua Toko) - Untuk Customer
        // Endpoint: GET /api/stores
        StoresController_1.prototype.getAllStores = function () {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.storesService.findAll()];
                });
            });
        };
        // 5. 🌐 ENDPOINT PUBLIK (Melihat Produk dari Toko dengan Pagination & Filter)
        // Endpoint: GET /api/stores/:id/products
        StoresController_1.prototype.getStoreProducts = function (id, query) {
            return __awaiter(this, void 0, void 0, function () {
                var storeId, store, productsResult;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            storeId = parseInt(id);
                            return [4 /*yield*/, this.storesService.findOne(storeId)];
                        case 1:
                            store = _a.sent();
                            return [4 /*yield*/, this.productsService.findAll({
                                    storeId: storeId,
                                    page: query.page ? parseInt(query.page) : undefined,
                                    limit: query.limit ? parseInt(query.limit) : undefined,
                                    search: query.search,
                                    category: query.category,
                                    minPrice: query.minPrice ? parseFloat(query.minPrice) : undefined,
                                    maxPrice: query.maxPrice ? parseFloat(query.maxPrice) : undefined,
                                    inStock: query.inStock === 'true',
                                    sortBy: query.sortBy,
                                })];
                        case 2:
                            productsResult = _a.sent();
                            return [2 /*return*/, __assign(__assign({}, productsResult), { store: store })];
                    }
                });
            });
        };
        // 6. 🌐 ENDPOINT PUBLIK (Melihat Halaman Toko)
        // Endpoint: GET /api/stores/:slug
        StoresController_1.prototype.getStoreDetail = function (slug) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    // Tidak perlu guard karena ini adalah halaman publik
                    return [2 /*return*/, this.storesService.findStoreBySlug(slug)];
                });
            });
        };
        return StoresController_1;
    }());
    __setFunctionName(_classThis, "StoresController");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _triggerMigration_decorators = [(0, common_1.Post)('migrate-data')];
        _createStore_decorators = [(0, common_1.Post)(), (0, roles_decorator_1.Roles)('SELLER'), (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard)];
        _getMyStore_decorators = [(0, common_1.Get)('my'), (0, roles_decorator_1.Roles)('SELLER'), (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard)];
        _getAllStores_decorators = [(0, common_1.Get)()];
        _getStoreProducts_decorators = [(0, common_1.Get)(':id/products')];
        _getStoreDetail_decorators = [(0, common_1.Get)(':slug')];
        __esDecorate(_classThis, null, _triggerMigration_decorators, { kind: "method", name: "triggerMigration", static: false, private: false, access: { has: function (obj) { return "triggerMigration" in obj; }, get: function (obj) { return obj.triggerMigration; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _createStore_decorators, { kind: "method", name: "createStore", static: false, private: false, access: { has: function (obj) { return "createStore" in obj; }, get: function (obj) { return obj.createStore; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _getMyStore_decorators, { kind: "method", name: "getMyStore", static: false, private: false, access: { has: function (obj) { return "getMyStore" in obj; }, get: function (obj) { return obj.getMyStore; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _getAllStores_decorators, { kind: "method", name: "getAllStores", static: false, private: false, access: { has: function (obj) { return "getAllStores" in obj; }, get: function (obj) { return obj.getAllStores; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _getStoreProducts_decorators, { kind: "method", name: "getStoreProducts", static: false, private: false, access: { has: function (obj) { return "getStoreProducts" in obj; }, get: function (obj) { return obj.getStoreProducts; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _getStoreDetail_decorators, { kind: "method", name: "getStoreDetail", static: false, private: false, access: { has: function (obj) { return "getStoreDetail" in obj; }, get: function (obj) { return obj.getStoreDetail; } }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        StoresController = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return StoresController = _classThis;
}();
exports.StoresController = StoresController;
