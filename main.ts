p='/input/',f=require('fs'),d=f.readdirSync(p)+'',f.writeFileSync('/output/'+d.replace(/in$/,'out'),f.readFileSync(p+d,'utf8').replace(/^\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
