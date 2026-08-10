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
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailModule = void 0;
var common_1 = require("@nestjs/common");
var mailer_1 = require("@nestjs-modules/mailer");
var mail_service_1 = require("./mail.service");
var mail_scheduler_service_1 = require("./mail-scheduler.service");
var mail_controller_1 = require("./mail.controller");
var prisma_module_1 = require("../prisma/prisma.module");
// Module untuk fitur email dan notifikasi
// @Global decorator: module ini bisa digunakan di semua module lain tanpa import ulang
var MailModule = function () {
    var _classDecorators = [(0, common_1.Global)(), (0, common_1.Module)({
            imports: [
                prisma_module_1.PrismaModule,
                // Konfigurasi SMTP menggunakan Ethereal Email (untuk testing)
                mailer_1.MailerModule.forRoot({
                    transport: {
                        host: 'smtp.ethereal.email',
                        port: 587,
                        auth: {
                            user: 'ellsworth.shields73@ethereal.email',
                            pass: 'rUJMYKfm5NZJqd7BAf',
                        },
                    },
                    defaults: {
                        from: '"E-Commerce Admin" <admin@ecommerce.com>',
                    },
                }),
            ],
            controllers: [mail_controller_1.MailController], // Controller untuk endpoint notifikasi
            providers: [mail_service_1.MailService, mail_scheduler_service_1.MailSchedulerService], // Service untuk kirim email dan scheduler
            exports: [mail_service_1.MailService, mail_scheduler_service_1.MailSchedulerService], // Export agar bisa dipakai module lain
        })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var MailModule = _classThis = /** @class */ (function () {
        function MailModule_1() {
        }
        return MailModule_1;
    }());
    __setFunctionName(_classThis, "MailModule");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        MailModule = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return MailModule = _classThis;
}();
exports.MailModule = MailModule;
