"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StartCommand = void 0;
const telegraf_1 = require("telegraf");
const command_class_1 = require("./command.class"); // путь подстрой под свой проект
class StartCommand extends command_class_1.Command {
    constructor(bot) {
        super(bot);
    }
    handle() {
        this.bot.start((ctx) => {
            console.log(ctx.session);
            ctx.reply('Вам понравился курс?', telegraf_1.Markup.inlineKeyboard([
                telegraf_1.Markup.button.callback('👍', 'course_like'),
                telegraf_1.Markup.button.callback('👎', 'course_dislike'),
            ]));
        });
        this.bot.action('course_like', (ctx) => {
            ctx.session.courseLike = true;
            ctx.editMessageText('💥 Круто!');
        });
        this.bot.action('course_dislike', (ctx) => {
            ctx.session.courseLike = false;
            ctx.editMessageText('😒');
        });
    }
}
exports.StartCommand = StartCommand;
