// Só formata informações já disponíveis nas bibliotecas das fichas.
export const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export const str=v=>typeof v==='string'||typeof v==='number'?String(v):Array.isArray(v)?v.filter(x=>typeof x==='string').join(', '):'';
export const title=x=>str(x.nome||x.name)||'Sem nome';
export const kind=x=>str(x.tipo)||'referência';
export const cls=x=>str(x.classe||x.className||x.escola)||(kind(x)==='classe'?title(x):'');
export const groups=x=>[...new Set([cls(x),x.escola,...(Array.isArray(x.classes)?x.classes:[])].filter(Boolean))];
export const page=x=>str(x.pagina??x.paginaLivro??x.page);
export const pageLabel=x=>!page(x)?'':/^\d/.test(page(x))?'p. '+page(x):page(x);
export function desc(x){
 const detail=str(x.desc||x.efeito||x.notes||x.descricao),summary=str(x.resumoPt||x.resumo);
 if(!detail)return summary;
 if(!summary||detail.includes(summary))return detail;
 return summary.includes(detail)?summary:summary+'\n'+detail;
}
function named(values){
 return (values||[]).map(x=>[x.nome,x.desc||x.resumoPt].filter(Boolean).join(' — ')).join('\n');
}
export function referenceFields(x){
 const fields=[];
 function add(label,value){const text=str(value).trim();if(text)fields.push([label,text])}
 const spell=x.tipo==='magias';
 if(x.tipo!=='classe')add(x.tipo==='habilidade de papel'?'Papel':'Classe',x.classe||x.className);
 if(x.tipo!=='subclasse')add('Subclasse',x.subclasse);
 add('Classes',x.classes);add('Escola',x.escola);add('Disciplina',x.disciplina);
 add('Categoria',x.categoria);add('Camada',x.camada);add('Grupo',x.grupo);
 add('Antecedente',x.antecedente);add('Poder de origem',x.poderOrigem);
 add('Atributo-chave',x.atributoChave);add('Atributos',x.atributosPt);add('Perícias',x.pericias);add('Ferramenta',x.ferramenta);
 add('Talento',x.talentoNome);add('Equipamento',x.equipamento);
 add('Tipo de criatura',x.tipoCriatura);add('Tamanho',x.tamanho);
 if(x.deslocamentoMetros!=null)add('Deslocamento',x.deslocamentoMetros+' m');
 add('Traços',named(x.tracos));add('Vantagens',x.vantagens||named(x.vantagensArquetipo));
 add('Desvantagens',named(x.desvantagensArquetipo));add('Observação',x.observacaoArquetipo);
 if(x.attrs)add('Atributos',['Pulso '+x.attrs.pulso,'Técnica '+x.attrs.tecnica,'Firmeza '+x.attrs.firmeza]);
 if(spell)add('Círculo',Number(x.nivel)===0?'Truque':x.nivel);
 else add('Nível / grau',x.nivelMinimo??x.nivel??x.grau);
 add('Nível máximo',x.nivelMaximo);
 if(x.nexMinimo!=null)add('NEX mínimo',String(x.nexMinimo).replace(/%?$/,'%'));
 add('Estágio mínimo',x.estagioMinimo);add('Círculo',x.circulo);add('Elemento',x.elemento);
 add('Requisito',x.requisitoPt||x.requisito||x.requisitos||x.requires);
 add('Custo',x.custo??x.fv_nvl);add('Ganho',x.ganho);add('Custo em PM',x.pm);
 add('Ativação',x.ativacao);add('Uso',x.uso);add('Execução',x.execucao||x.tempo);
 add('Alcance',x.alcance);add('Área / alvo',x.area||x.alvos||x.alvo);
 add('Duração',x.duracao);add('Resistência',x.resistencia||x.salvaguarda);add('Teste',x.teste);
 if(typeof x.ofensiva==='boolean')add('Ofensiva',x.ofensiva?'Sim':'Não');
 add('Componentes',x.componentes||(spell?[x.verbal&&'Verbal',x.somatico&&'Somático',x.material&&'Material'].filter(Boolean):''));
 if(x.material)add('Material',x.materialDetalhe);
 if(x.concentracao)add('Concentração','Sim');
 if(x.ritual===true)add('Ritual','Sim');
 if(x.mecanica&&!desc(x).includes(x.mecanica))add('Mecânica',x.mecanica);
 add('Dano',x.dano||x.damage);add('Preço (eb)',x.cost);add('Cadência',x.rof);
 if(x.capacity>0)add('Capacidade',x.capacity);
 add('Proteção',x.sp);add('Instalação',x.install);add('Perda de humanidade',x.loss);
 add('Dados de perda',x.dice);add('Espaços',x.slots);add('ATQ',x.atk);add('DEF',x.def);add('REZ',x.rez);
 for(const [label,value] of x.marcos||[])add(label,value);
 add('Fonte',x.fonte);add(x.paginaConferida===false?'Referência geral':'Página',page(x));
 return fields;
}
export function searchText(x,label=''){
 return norm([title(x),kind(x),label,x.alias,x.nomeOriginal,cls(x),desc(x),...referenceFields(x).map(([,v])=>v)].join(' '));
}
