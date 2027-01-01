// Minimal bindings for the production quote functions in fleet25.js and battle25.js.
const min = Math.min
const broken = (unit,slot) => unit.faults?.[slot] === 2
const disabled = unit => [3,4,6].some(slot => broken(unit,slot))
const partLabels = ['主炮','副炮','S-E']
function training() {
  const driver = {
    joined:true, hp:100, owned:true, ride:true, shells:2, se25:3,
    kit:['训练炮','机枪','训练弹仓','标准'], faults:{}, driving_lv:1
  }
  const passenger = {joined:true, hp:100, ride:false, passenger25:0}
  const battle = {party:[driver,passenger], orders:[]}
  const peek = action => quote25(battle, battle.orders.length % 2, action)
  function add(action) {
    if (battle.orders.length >= 2) return '两人已下令'
    const bill25 = peek(action)
    if (bill25.error) return bill25.error
    battle.orders.push({i:battle.orders.length,a:action,bill25})
    return ''
  }
  return {battle, peek, add, undo:()=>battle.orders.pop(), left:()=>reserve25(battle,0)}
}
