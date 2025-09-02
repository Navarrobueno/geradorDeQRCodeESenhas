import qr from "qrcode-terminal";
import chalk from "chalk";

async function handle(err, result) {

    if(err){
        console.log(chalk.red.italic("error on application"));
        return;
    }
    const isIsmall = result.type == 2;
    qr.generate(result.link, {small: isIsmall}, (qrcode) => {
        console.log(chalk.green("QR Code gerado com sucesso \n "));
        console.log(qrcode);

    })
}

export default handle;