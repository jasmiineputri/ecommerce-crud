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
exports.OrdersService = void 0;
var common_1 = require("@nestjs/common");
// Service untuk logika bisnis pesanan (checkout, history, update status)
var OrdersService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var OrdersService = _classThis = /** @class */ (function () {
        function OrdersService_1(prisma, // Service untuk akses database
        mailService) {
            this.prisma = prisma;
            this.mailService = mailService;
        }
        // Fungsi 1: Checkout - Mengubah item keranjang menjadi pesanan
        // Validasi: keranjang tidak boleh kosong, alamat harus lengkap
        // Proses: buat order, kurangi stok, kirim email, hapus item dari keranjang
        OrdersService_1.prototype.checkout = function (userId, shippingAddress, selectedItemIds) {
            return __awaiter(this, void 0, void 0, function () {
                var cart, itemsToCheckout, customer, isJavaProvince, calculateShippingCost, lowStockItems, orderResult, sellerProducts;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.cart.findUnique({
                                where: { userId: userId },
                                include: {
                                    items: {
                                        include: {
                                            product: {
                                                include: {
                                                    // ✅ INCLUDE STORE DAN SELLER
                                                    store: {
                                                        include: { seller: true }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            })];
                        case 1:
                            cart = _a.sent();
                            if (!cart || cart.items.length === 0) {
                                throw new common_1.BadRequestException('Keranjang kosong.');
                            }
                            if (!shippingAddress.address || !shippingAddress.recipientName) {
                                throw new common_1.BadRequestException('Alamat pengiriman lengkap wajib diisi.');
                            }
                            itemsToCheckout = selectedItemIds && selectedItemIds.length > 0
                                ? cart.items.filter(function (item) { return selectedItemIds.includes(item.id); })
                                : cart.items;
                            if (itemsToCheckout.length === 0) {
                                throw new common_1.BadRequestException('Tidak ada item yang dipilih untuk checkout.');
                            }
                            return [4 /*yield*/, this.prisma.user.findUnique({ where: { id: userId } })];
                        case 2:
                            customer = _a.sent();
                            isJavaProvince = function (provinceName) {
                                if (!provinceName)
                                    return false;
                                var province = provinceName.toLowerCase().trim();
                                // Daftar provinsi di Pulau Jawa
                                var javaProvinces = [
                                    'dki jakarta',
                                    'jakarta',
                                    'jawa barat',
                                    'jabar',
                                    'west java',
                                    'jawa tengah',
                                    'jateng',
                                    'central java',
                                    'jawa timur',
                                    'jatim',
                                    'east java',
                                    'banten',
                                    'daerah istimewa yogyakarta',
                                    'di yogyakarta',
                                    'yogyakarta',
                                    'jogja',
                                    'diy'
                                ];
                                return javaProvinces.some(function (p) { return province.includes(p) || p.includes(province); });
                            };
                            calculateShippingCost = function (courier, province) {
                                if (!courier || !province)
                                    return 0;
                                var isJava = isJavaProvince(province);
                                return isJava ? 8000 : 10000; // Rp 8.000 untuk Jawa, Rp 10.000 untuk luar Jawa
                            };
                            lowStockItems = [];
                            return [4 /*yield*/, this.prisma.$transaction(function (tx) { return __awaiter(_this, void 0, void 0, function () {
                                    var totalAmount, _i, itemsToCheckout_1, item, shippingCost, order, orderItemsData, _a, itemsToCheckout_2, item, updatedProduct;
                                    var _b, _c;
                                    return __generator(this, function (_d) {
                                        switch (_d.label) {
                                            case 0:
                                                totalAmount = 0;
                                                for (_i = 0, itemsToCheckout_1 = itemsToCheckout; _i < itemsToCheckout_1.length; _i++) {
                                                    item = itemsToCheckout_1[_i];
                                                    if (item.product.stock < item.quantity) {
                                                        throw new common_1.BadRequestException("Stok ".concat(item.product.name, " habis."));
                                                    }
                                                    shippingCost = calculateShippingCost(item.courier, shippingAddress.province);
                                                    totalAmount += (Number(item.product.price) * item.quantity) + shippingCost;
                                                }
                                                return [4 /*yield*/, tx.order.create({
                                                        data: {
                                                            userId: userId,
                                                            status: 'PENDING',
                                                            total: totalAmount,
                                                            recipientName: shippingAddress.recipientName,
                                                            recipientPhone: shippingAddress.recipientPhone,
                                                            address: shippingAddress.address,
                                                            city: shippingAddress.city,
                                                            province: shippingAddress.province,
                                                            postalCode: shippingAddress.postalCode,
                                                        },
                                                    })];
                                            case 1:
                                                order = _d.sent();
                                                orderItemsData = itemsToCheckout.map(function (item) {
                                                    // Hitung ongkir berdasarkan provinsi
                                                    var shippingCost = calculateShippingCost(item.courier, shippingAddress.province);
                                                    return {
                                                        orderId: order.id,
                                                        productId: item.productId,
                                                        quantity: item.quantity,
                                                        price: item.product.price,
                                                        note: item.note,
                                                        courier: item.courier || null,
                                                        shippingCost: shippingCost,
                                                    };
                                                });
                                                return [4 /*yield*/, tx.orderItem.createMany({ data: orderItemsData })];
                                            case 2:
                                                _d.sent();
                                                _a = 0, itemsToCheckout_2 = itemsToCheckout;
                                                _d.label = 3;
                                            case 3:
                                                if (!(_a < itemsToCheckout_2.length)) return [3 /*break*/, 6];
                                                item = itemsToCheckout_2[_a];
                                                return [4 /*yield*/, tx.product.update({
                                                        where: { id: item.productId },
                                                        data: { stock: { decrement: item.quantity } },
                                                    })];
                                            case 4:
                                                updatedProduct = _d.sent();
                                                if (updatedProduct.stock < 5) {
                                                    // ✅ FIX NULL CHECK dengan optional chaining (?.)
                                                    lowStockItems.push({
                                                        email: (_c = (_b = item.product.store) === null || _b === void 0 ? void 0 : _b.seller.email) !== null && _c !== void 0 ? _c : null,
                                                        name: updatedProduct.name,
                                                        stock: updatedProduct.stock
                                                    });
                                                }
                                                _d.label = 5;
                                            case 5:
                                                _a++;
                                                return [3 /*break*/, 3];
                                            case 6: 
                                            // Hapus hanya item yang di-checkout
                                            return [4 /*yield*/, tx.cartItem.deleteMany({
                                                    where: {
                                                        id: { in: itemsToCheckout.map(function (item) { return item.id; }) }
                                                    }
                                                })];
                                            case 7:
                                                // Hapus hanya item yang di-checkout
                                                _d.sent();
                                                return [2 /*return*/, order];
                                        }
                                    });
                                }); })];
                        case 3:
                            orderResult = _a.sent();
                            // --- KIRIM EMAIL ---
                            if (customer) {
                                // Kirim email konfirmasi terpisah untuk setiap produk
                                itemsToCheckout.forEach(function (item) {
                                    var _a;
                                    // Hitung ongkir berdasarkan provinsi
                                    var shippingCost = calculateShippingCost(item.courier, shippingAddress.province);
                                    _this.mailService.sendOrderConfirmation(customer.email, orderResult.id, item.product.id, item.product.name, item.quantity, ((_a = item.product.store) === null || _a === void 0 ? void 0 : _a.name) || 'Toko', Number(item.product.price), item.courier || undefined, shippingCost > 0 ? shippingCost : undefined).catch(console.error);
                                });
                            }
                            sellerProducts = new Map();
                            itemsToCheckout.forEach(function (item) {
                                var _a, _b;
                                var sellerEmail = (_a = item.product.store) === null || _a === void 0 ? void 0 : _a.seller.email;
                                var storeName = (_b = item.product.store) === null || _b === void 0 ? void 0 : _b.name;
                                if (sellerEmail && storeName) {
                                    if (!sellerProducts.has(sellerEmail)) {
                                        sellerProducts.set(sellerEmail, []);
                                    }
                                    sellerProducts.get(sellerEmail).push({
                                        name: item.product.name,
                                        quantity: item.quantity,
                                        storeName: storeName
                                    });
                                }
                            });
                            sellerProducts.forEach(function (products, sellerEmail) {
                                _this.mailService.sendNewOrderAlert(sellerEmail, orderResult.id, products).catch(console.error);
                            });
                            lowStockItems.forEach(function (alert) {
                                if (alert.email) {
                                    _this.mailService.sendLowStockAlert(alert.email, alert.name, alert.stock).catch(console.error);
                                }
                            });
                            return [2 /*return*/, orderResult];
                    }
                });
            });
        };
        // 2. GET HISTORY
        OrdersService_1.prototype.getOrderHistory = function (userId) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, this.prisma.order.findMany({
                            where: { userId: userId },
                            include: { items: { include: { product: { include: { store: true } } } } },
                            orderBy: { createdAt: 'desc' }
                        })];
                });
            });
        };
        // 3. GET ALL (untuk seller: hanya order yang mengandung produk dari toko mereka)
        OrdersService_1.prototype.getAllOrders = function (sellerId) {
            return __awaiter(this, void 0, void 0, function () {
                var store, orders;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!sellerId) return [3 /*break*/, 3];
                            return [4 /*yield*/, this.prisma.store.findUnique({
                                    where: { sellerId: sellerId }
                                })];
                        case 1:
                            store = _a.sent();
                            if (!store) {
                                return [2 /*return*/, []]; // Seller belum punya toko
                            }
                            return [4 /*yield*/, this.prisma.order.findMany({
                                    where: {
                                        items: {
                                            some: {
                                                product: {
                                                    storeId: store.id
                                                }
                                            }
                                        }
                                    },
                                    include: {
                                        user: true,
                                        items: {
                                            where: {
                                                product: {
                                                    storeId: store.id // Filter items: hanya tampilkan produk dari toko seller
                                                }
                                            },
                                            include: {
                                                product: {
                                                    include: { store: true }
                                                }
                                            }
                                        }
                                    },
                                    orderBy: { createdAt: 'desc' }
                                })];
                        case 2:
                            orders = _a.sent();
                            // Hitung total untuk produk dari toko seller saja
                            return [2 /*return*/, orders.map(function (order) {
                                    var sellerTotal = order.items.reduce(function (sum, item) {
                                        return sum + (Number(item.price) * item.quantity);
                                    }, 0);
                                    return __assign(__assign({}, order), { sellerTotal: sellerTotal // Total khusus untuk produk dari toko seller
                                     });
                                })];
                        case 3: 
                        // Admin: tampilkan semua order
                        return [2 /*return*/, this.prisma.order.findMany({
                                include: { user: true, items: { include: { product: { include: { store: true } } } } },
                                orderBy: { createdAt: 'desc' }
                            })];
                    }
                });
            });
        };
        // 4. UPDATE STATUS
        OrdersService_1.prototype.updateStatus = function (orderId, status) {
            return __awaiter(this, void 0, void 0, function () {
                var updatedOrder;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.order.update({
                                where: { id: orderId },
                                data: { status: status },
                                include: {
                                    user: true,
                                    items: {
                                        include: {
                                            product: {
                                                include: {
                                                    store: true
                                                }
                                            }
                                        }
                                    }
                                }
                            })];
                        case 1:
                            updatedOrder = _a.sent();
                            if (updatedOrder.user) {
                                // Kirim email terpisah untuk setiap produk
                                updatedOrder.items.forEach(function (item) {
                                    var _a;
                                    _this.mailService.sendStatusUpdate(updatedOrder.user.email, orderId, status, item.product.id, item.product.name, item.quantity, ((_a = item.product.store) === null || _a === void 0 ? void 0 : _a.name) || 'Toko').catch(console.error);
                                });
                            }
                            return [2 /*return*/, updatedOrder];
                    }
                });
            });
        };
        return OrdersService_1;
    }());
    __setFunctionName(_classThis, "OrdersService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        OrdersService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return OrdersService = _classThis;
}();
exports.OrdersService = OrdersService;
