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
exports.AuthService = void 0;
var common_1 = require("@nestjs/common");
var bcrypt = require("bcrypt");
var AuthService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var AuthService = _classThis = /** @class */ (function () {
        //prisma untuk akses database, JWTService untuk membuat token
        function AuthService_1(prisma, jwtService) {
            this.prisma = prisma;
            this.jwtService = jwtService;
        }
        // register
        AuthService_1.prototype.register = function (data) {
            return __awaiter(this, void 0, void 0, function () {
                var existingUser, existingStore, hashedPassword, newUser, tokens;
                var _this = this;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.user.findUnique({ where: { email: data.email } })];
                        case 1:
                            existingUser = _a.sent();
                            if (existingUser)
                                throw new common_1.ConflictException('Email sudah terdaftar');
                            //validasi seller harus punya nama toko
                            if (data.role === 'SELLER' && !data.storeName) {
                                throw new common_1.ConflictException('Nama toko wajib diisi untuk seller');
                            }
                            if (!(data.role === 'SELLER')) return [3 /*break*/, 3];
                            return [4 /*yield*/, this.prisma.store.findUnique({ where: { name: data.storeName } })];
                        case 2:
                            existingStore = _a.sent();
                            if (existingStore)
                                throw new common_1.ConflictException('Nama toko sudah digunakan, pilih nama lain');
                            _a.label = 3;
                        case 3: return [4 /*yield*/, bcrypt.hash(data.password, 10)];
                        case 4:
                            hashedPassword = _a.sent();
                            return [4 /*yield*/, this.prisma.$transaction(function (prisma) { return __awaiter(_this, void 0, void 0, function () {
                                    var user, storeSlug;
                                    return __generator(this, function (_a) {
                                        switch (_a.label) {
                                            case 0: return [4 /*yield*/, prisma.user.create({
                                                    data: {
                                                        email: data.email,
                                                        password: hashedPassword,
                                                        role: data.role || 'CUSTOMER',
                                                    },
                                                })];
                                            case 1:
                                                user = _a.sent();
                                                if (!(user.role === 'SELLER')) return [3 /*break*/, 3];
                                                storeSlug = data.storeName.toLowerCase().replace(/\s+/g, '-') + '-' + user.id;
                                                return [4 /*yield*/, prisma.store.create({
                                                        data: {
                                                            name: data.storeName,
                                                            slug: storeSlug,
                                                            sellerId: user.id, //sambungkan toko ke user tadi
                                                        },
                                                    })];
                                            case 2:
                                                _a.sent();
                                                _a.label = 3;
                                            case 3: return [2 /*return*/, user];
                                        }
                                    });
                                }); })];
                        case 5:
                            newUser = _a.sent();
                            return [4 /*yield*/, this.getTokens(newUser.id, newUser.email, newUser.role)];
                        case 6:
                            tokens = _a.sent();
                            return [4 /*yield*/, this.updateRefreshToken(newUser.id, tokens.refresh_token)];
                        case 7:
                            _a.sent();
                            return [2 /*return*/, tokens];
                    }
                });
            });
        };
        //login (masuk aplikasi)
        AuthService_1.prototype.login = function (data) {
            return __awaiter(this, void 0, void 0, function () {
                var user, isMatch, tokens;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            console.log('🔍 Login attempt for:', data.email);
                            return [4 /*yield*/, this.prisma.user.findUnique({ where: { email: data.email } })];
                        case 1:
                            user = _a.sent();
                            if (!user) {
                                console.log('❌ User not found:', data.email);
                                throw new common_1.UnauthorizedException('Email atau password salah');
                            }
                            console.log('✅ User found:', user.email, 'Role:', user.role);
                            return [4 /*yield*/, bcrypt.compare(data.password, user.password)];
                        case 2:
                            isMatch = _a.sent();
                            if (!isMatch) {
                                console.log('❌ Password mismatch for:', data.email);
                                throw new common_1.UnauthorizedException('Email atau password salah');
                            }
                            console.log('✅ Password correct, generating tokens...');
                            return [4 /*yield*/, this.getTokens(user.id, user.email, user.role)];
                        case 3:
                            tokens = _a.sent();
                            //simpan refresh token ke database untuk keamanan
                            return [4 /*yield*/, this.updateRefreshToken(user.id, tokens.refresh_token)];
                        case 4:
                            //simpan refresh token ke database untuk keamanan
                            _a.sent();
                            console.log('✅ Login successful for:', data.email);
                            return [2 /*return*/, tokens];
                    }
                });
            });
        };
        // 3. LOGOUT
        AuthService_1.prototype.logout = function (userId) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    //hapus refresh token dari database agar token tidak bisa dipakai lagi
                    return [2 /*return*/, this.prisma.user.update({
                            where: { id: userId },
                            data: { hashedRefreshToken: null },
                        })];
                });
            });
        };
        // 4. REFRESH TOKEN
        AuthService_1.prototype.refreshTokens = function (userId, rt) {
            return __awaiter(this, void 0, void 0, function () {
                var user, rtMatches, tokens;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.user.findUnique({ where: { id: userId } })];
                        case 1:
                            user = _a.sent();
                            if (!user || !user.hashedRefreshToken)
                                throw new common_1.ForbiddenException('Akses ditolak');
                            return [4 /*yield*/, bcrypt.compare(rt, user.hashedRefreshToken)];
                        case 2:
                            rtMatches = _a.sent();
                            if (!rtMatches)
                                throw new common_1.ForbiddenException('Akses ditolak');
                            return [4 /*yield*/, this.getTokens(user.id, user.email, user.role)];
                        case 3:
                            tokens = _a.sent();
                            return [4 /*yield*/, this.updateRefreshToken(user.id, tokens.refresh_token)];
                        case 4:
                            _a.sent();
                            return [2 /*return*/, tokens];
                    }
                });
            });
        };
        //delete user (hapus permanen)
        AuthService_1.prototype.deleteUser = function (userId) {
            return __awaiter(this, void 0, void 0, function () {
                var userOrders, _i, userOrders_1, order;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: 
                        //memberishkan data terkait user sebelum menghapus usernya 
                        return [4 /*yield*/, this.prisma.cartItem.deleteMany({ where: { cart: { userId: userId } } })];
                        case 1:
                            //memberishkan data terkait user sebelum menghapus usernya 
                            _a.sent(); //hapus isi keranjang
                            return [4 /*yield*/, this.prisma.cart.deleteMany({ where: { userId: userId } })];
                        case 2:
                            _a.sent(); // hapus keranjang
                            return [4 /*yield*/, this.prisma.order.findMany({ where: { userId: userId } })];
                        case 3:
                            userOrders = _a.sent();
                            _i = 0, userOrders_1 = userOrders;
                            _a.label = 4;
                        case 4:
                            if (!(_i < userOrders_1.length)) return [3 /*break*/, 7];
                            order = userOrders_1[_i];
                            return [4 /*yield*/, this.prisma.orderItem.deleteMany({ where: { orderId: order.id } })];
                        case 5:
                            _a.sent();
                            _a.label = 6;
                        case 6:
                            _i++;
                            return [3 /*break*/, 4];
                        case 7: return [4 /*yield*/, this.prisma.order.deleteMany({ where: { userId: userId } })];
                        case 8:
                            _a.sent();
                            //hapus toko jika dia seller
                            return [4 /*yield*/, this.prisma.store.deleteMany({ where: { sellerId: userId } })];
                        case 9:
                            //hapus toko jika dia seller
                            _a.sent();
                            //hapus usernya
                            return [2 /*return*/, this.prisma.user.delete({ where: { id: userId } })];
                    }
                });
            });
        };
        //get user profile (lihat data diri)
        AuthService_1.prototype.getProfile = function (userId) {
            return __awaiter(this, void 0, void 0, function () {
                var user;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.user.findUnique({
                                where: { id: userId },
                                select: { id: true, email: true, name: true, phone: true, role: true },
                            })];
                        case 1:
                            user = _a.sent();
                            if (!user)
                                throw new common_1.UnauthorizedException('User tidak ditemukan');
                            return [2 /*return*/, user];
                    }
                });
            });
        };
        //update user profile (ubah data diri)
        AuthService_1.prototype.updateProfile = function (userId, data) {
            return __awaiter(this, void 0, void 0, function () {
                var user;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.prisma.user.update({
                                where: { id: userId },
                                data: __assign(__assign({}, (data.name !== undefined && { name: data.name })), (data.phone !== undefined && { phone: data.phone })),
                                select: { id: true, email: true, name: true, phone: true, role: true },
                            })];
                        case 1:
                            user = _a.sent();
                            return [2 /*return*/, user];
                    }
                });
            });
        };
        //mengupdate refresh token di database
        AuthService_1.prototype.updateRefreshToken = function (userId, rt) {
            return __awaiter(this, void 0, void 0, function () {
                var hash;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, bcrypt.hash(rt, 10)];
                        case 1:
                            hash = _a.sent();
                            return [4 /*yield*/, this.prisma.user.update({
                                    where: { id: userId },
                                    data: { hashedRefreshToken: hash },
                                })];
                        case 2:
                            _a.sent();
                            return [2 /*return*/];
                    }
                });
            });
        };
        //membuat access token dan refresh token
        AuthService_1.prototype.getTokens = function (userId, email, role) {
            return __awaiter(this, void 0, void 0, function () {
                var payload, at, rt;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            payload = { sub: userId, email: email, role: role };
                            return [4 /*yield*/, this.jwtService.signAsync(payload, {
                                    expiresIn: '1h', // <--- DIGANTI KE 1 JAM
                                    secret: process.env.JWT_SECRET || 'rahasia_super_aman_jangan_disebar',
                                })];
                        case 1:
                            at = _a.sent();
                            return [4 /*yield*/, this.jwtService.signAsync(payload, {
                                    expiresIn: '7d',
                                    secret: process.env.JWT_SECRET || 'rahasia_super_aman_jangan_disebar',
                                })];
                        case 2:
                            rt = _a.sent();
                            return [2 /*return*/, {
                                    access_token: at,
                                    refresh_token: rt,
                                    user: { id: userId, email: email, role: role }
                                }];
                    }
                });
            });
        };
        return AuthService_1;
    }());
    __setFunctionName(_classThis, "AuthService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        AuthService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return AuthService = _classThis;
}();
exports.AuthService = AuthService;
