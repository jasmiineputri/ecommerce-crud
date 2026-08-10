"use strict";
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
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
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
exports.ProductsService = void 0;
var common_1 = require("@nestjs/common");
// Service untuk logika bisnis pengelolaan produk
var ProductsService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var ProductsService = _classThis = /** @class */ (function () {
        function ProductsService_1(prisma, storesService) {
            this.prisma = prisma;
            this.storesService = storesService;
        }
        // Fungsi 1: Membuat produk baru
        // - Generate SKU otomatis
        // - Upload gambar (opsional, maksimal 5 file)
        // - Simpan path gambar ke database
        ProductsService_1.prototype.create = function (sellerId, dto, files) {
            return __awaiter(this, void 0, void 0, function () {
                var store, sku, imagePaths, sizeChartValue;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.storesService.findStoreIdBySeller(sellerId)];
                        case 1:
                            store = _a.sent();
                            sku = "SKU-".concat(Date.now());
                            imagePaths = files && files.length > 0 ? files.map(function (file) { return file.filename; }) : [];
                            sizeChartValue = dto.sizeChart && dto.sizeChart.trim() !== '' ? dto.sizeChart : null;
                            return [2 /*return*/, this.prisma.product.create({
                                    data: {
                                        name: dto.name,
                                        description: dto.description,
                                        price: dto.price,
                                        stock: dto.stock,
                                        category: dto.category,
                                        sku: sku,
                                        images: imagePaths,
                                        sizeChart: sizeChartValue,
                                        storeId: store.id,
                                    },
                                })];
                    }
                });
            });
        };
        // Fungsi 2: Mengambil semua produk dengan fitur lengkap:
        // - Search (nama atau deskripsi)
        // - Filter (kategori, range harga, stok tersedia)
        // - Sort (terbaru, harga naik/turun, popularitas)
        // - Pagination (page & limit)
        ProductsService_1.prototype.findAll = function (params) {
            return __awaiter(this, void 0, void 0, function () {
                var page, limit, skip, where, orderBy, total, products;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            page = (params === null || params === void 0 ? void 0 : params.page) || 1;
                            limit = (params === null || params === void 0 ? void 0 : params.limit) || 20;
                            skip = (page - 1) * limit;
                            where = {};
                            // Filter by store ID if provided
                            if (params === null || params === void 0 ? void 0 : params.storeId) {
                                where.storeId = params.storeId;
                            }
                            // Search by name or description
                            if (params === null || params === void 0 ? void 0 : params.search) {
                                where.OR = [
                                    { name: { contains: params.search, mode: 'insensitive' } },
                                    { description: { contains: params.search, mode: 'insensitive' } },
                                ];
                            }
                            // Filter by category
                            if (params === null || params === void 0 ? void 0 : params.category) {
                                where.category = params.category;
                            }
                            // Filter by price range
                            if ((params === null || params === void 0 ? void 0 : params.minPrice) !== undefined || (params === null || params === void 0 ? void 0 : params.maxPrice) !== undefined) {
                                where.price = {};
                                if (params.minPrice !== undefined) {
                                    where.price.gte = params.minPrice;
                                }
                                if (params.maxPrice !== undefined) {
                                    where.price.lte = params.maxPrice;
                                }
                            }
                            // Filter by availability (in stock)
                            if (params === null || params === void 0 ? void 0 : params.inStock) {
                                where.stock = { gt: 0 };
                            }
                            orderBy = { createdAt: 'desc' };
                            if ((params === null || params === void 0 ? void 0 : params.sortBy) === 'price_asc') {
                                orderBy = { price: 'asc' };
                            }
                            else if ((params === null || params === void 0 ? void 0 : params.sortBy) === 'price_desc') {
                                orderBy = { price: 'desc' };
                            }
                            else if ((params === null || params === void 0 ? void 0 : params.sortBy) === 'popularity') {
                                // Sort by total quantity sold (aggregate from orderItems)
                                orderBy = { orderItems: { _count: 'desc' } };
                            }
                            return [4 /*yield*/, this.prisma.product.count({ where: where })];
                        case 1:
                            total = _a.sent();
                            return [4 /*yield*/, this.prisma.product.findMany({
                                    where: where,
                                    include: {
                                        store: {
                                            select: {
                                                id: true,
                                                name: true,
                                                seller: { select: { email: true, id: true } }
                                            }
                                        },
                                        _count: {
                                            select: { orderItems: true }
                                        }
                                    },
                                    orderBy: orderBy,
                                    skip: skip,
                                    take: limit,
                                })];
                        case 2:
                            products = _a.sent();
                            return [2 /*return*/, {
                                    data: products,
                                    meta: {
                                        total: total,
                                        page: page,
                                        limit: limit,
                                        totalPages: Math.ceil(total / limit),
                                    },
                                }];
                    }
                });
            });
        };
        // Fungsi 3: Mengambil detail produk berdasarkan ID
        // Include informasi toko dan seller
        ProductsService_1.prototype.findOne = function (id) {
            return __awaiter(this, void 0, void 0, function () {
                var product;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.product.findUnique({
                                where: { id: id },
                                // ✅ FIX: include store -> seller
                                include: {
                                    store: {
                                        select: { seller: { select: { email: true, id: true } } }
                                    }
                                },
                            })];
                        case 1:
                            product = _a.sent();
                            if (!product)
                                throw new common_1.NotFoundException("Product not found.");
                            return [2 /*return*/, product];
                    }
                });
            });
        };
        // Fungsi 4: Update produk
        // Validasi: hanya seller pemilik toko yang bisa update
        ProductsService_1.prototype.update = function (productId, sellerId, dto) {
            return __awaiter(this, void 0, void 0, function () {
                var store, product;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.storesService.findStoreIdBySeller(sellerId)];
                        case 1:
                            store = _a.sent();
                            return [4 /*yield*/, this.prisma.product.findUnique({ where: { id: productId } })];
                        case 2:
                            product = _a.sent();
                            // ✅ Validasi storeId
                            if (!product || product.storeId !== store.id) {
                                throw new common_1.NotFoundException("Product not found or access denied.");
                            }
                            return [2 /*return*/, this.prisma.product.update({
                                    where: { id: productId },
                                    data: dto,
                                })];
                    }
                });
            });
        };
        // Fungsi 5: Hapus produk
        // Validasi: hanya seller pemilik toko yang bisa hapus
        ProductsService_1.prototype.remove = function (productId, sellerId) {
            return __awaiter(this, void 0, void 0, function () {
                var store, product;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.storesService.findStoreIdBySeller(sellerId)];
                        case 1:
                            store = _a.sent();
                            return [4 /*yield*/, this.prisma.product.findUnique({ where: { id: productId } })];
                        case 2:
                            product = _a.sent();
                            if (!product || product.storeId !== store.id) {
                                throw new common_1.NotFoundException("Product not found or access denied.");
                            }
                            return [2 /*return*/, this.prisma.product.delete({ where: { id: productId } })];
                    }
                });
            });
        };
        return ProductsService_1;
    }());
    __setFunctionName(_classThis, "ProductsService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ProductsService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ProductsService = _classThis;
}();
exports.ProductsService = ProductsService;
