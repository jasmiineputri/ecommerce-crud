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
exports.CartsService = void 0;
var common_1 = require("@nestjs/common");
// Service untuk logika bisnis keranjang belanja
var CartsService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var CartsService = _classThis = /** @class */ (function () {
        // Dependency injection: akses database melalui Prisma
        function CartsService_1(prisma) {
            this.prisma = prisma;
        }
        // Fungsi 1: Mengambil keranjang user atau membuat baru jika belum ada
        // Include: items (isi keranjang), product (detail produk), store (info toko)
        CartsService_1.prototype.getOrCreateCart = function (userId) {
            return __awaiter(this, void 0, void 0, function () {
                var cart;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.cart.findUnique({
                                where: { userId: userId },
                                include: { items: { include: { product: { include: { store: true } } } } },
                            })];
                        case 1:
                            cart = _a.sent();
                            if (!!cart) return [3 /*break*/, 3];
                            return [4 /*yield*/, this.prisma.cart.create({
                                    data: { userId: userId },
                                    include: { items: { include: { product: { include: { store: true } } } } },
                                })];
                        case 2:
                            cart = _a.sent();
                            _a.label = 3;
                        case 3: return [2 /*return*/, cart];
                    }
                });
            });
        };
        // Fungsi 2: Menambahkan produk ke keranjang
        // Validasi: cek stok produk tersedia
        // Jika produk sudah ada di keranjang, tambahkan quantity-nya
        // Jika belum ada, buat cart item baru
        CartsService_1.prototype.addToCart = function (userId, productId, quantity, note, courier) {
            return __awaiter(this, void 0, void 0, function () {
                var cart, product, existingItem;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.getOrCreateCart(userId)];
                        case 1:
                            cart = _a.sent();
                            return [4 /*yield*/, this.prisma.product.findUnique({ where: { id: productId } })];
                        case 2:
                            product = _a.sent();
                            if (!product || product.stock < quantity) {
                                throw new common_1.NotFoundException('Produk tidak valid atau stok tidak cukup.');
                            }
                            return [4 /*yield*/, this.prisma.cartItem.findFirst({
                                    where: { cartId: cart.id, productId: productId },
                                })];
                        case 3:
                            existingItem = _a.sent();
                            if (existingItem) {
                                return [2 /*return*/, this.prisma.cartItem.update({
                                        where: { id: existingItem.id },
                                        data: {
                                            quantity: existingItem.quantity + quantity,
                                            note: note || existingItem.note, // Update note jika ada
                                            courier: courier || existingItem.courier, // Update courier jika ada
                                        },
                                    })];
                            }
                            else {
                                return [2 /*return*/, this.prisma.cartItem.create({
                                        data: {
                                            cartId: cart.id,
                                            productId: productId,
                                            quantity: quantity,
                                            note: note || null,
                                            courier: courier || null,
                                        },
                                    })];
                            }
                            return [2 /*return*/];
                    }
                });
            });
        };
        // Fungsi 3: Menghapus item dari keranjang
        // Validasi: pastikan item memang milik user ini
        CartsService_1.prototype.removeItem = function (userId, itemId) {
            return __awaiter(this, void 0, void 0, function () {
                var cart, item;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.getOrCreateCart(userId)];
                        case 1:
                            cart = _a.sent();
                            return [4 /*yield*/, this.prisma.cartItem.findFirst({
                                    where: { id: itemId, cartId: cart.id }
                                })];
                        case 2:
                            item = _a.sent();
                            if (!item) {
                                throw new common_1.NotFoundException('Item keranjang tidak ditemukan.');
                            }
                            return [2 /*return*/, this.prisma.cartItem.delete({ where: { id: itemId } })];
                    }
                });
            });
        };
        // Fungsi 4: Update quantity, note, atau courier dari item keranjang
        // Jika quantity dikurangi sampai 0 atau kurang, item akan dihapus otomatis
        // Update hanya field yang dikirimkan (partial update)
        CartsService_1.prototype.updateItem = function (userId, itemId, quantity, note, courier) {
            return __awaiter(this, void 0, void 0, function () {
                var cart, item, updateData;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.getOrCreateCart(userId)];
                        case 1:
                            cart = _a.sent();
                            return [4 /*yield*/, this.prisma.cartItem.findFirst({
                                    where: { id: itemId, cartId: cart.id }
                                })];
                        case 2:
                            item = _a.sent();
                            if (!item)
                                throw new common_1.NotFoundException('Item tidak ditemukan');
                            // Jika qty dikurangi sampai 0, hapus itemnya
                            if (quantity !== undefined && quantity <= 0) {
                                return [2 /*return*/, this.prisma.cartItem.delete({ where: { id: itemId } })];
                            }
                            updateData = {};
                            if (quantity !== undefined)
                                updateData.quantity = quantity;
                            if (note !== undefined)
                                updateData.note = note;
                            if (courier !== undefined)
                                updateData.courier = courier;
                            return [2 /*return*/, this.prisma.cartItem.update({
                                    where: { id: itemId },
                                    data: updateData
                                })];
                    }
                });
            });
        };
        return CartsService_1;
    }());
    __setFunctionName(_classThis, "CartsService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        CartsService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return CartsService = _classThis;
}();
exports.CartsService = CartsService;
