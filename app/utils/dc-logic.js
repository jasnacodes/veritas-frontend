// Small base class the page logic classes extend.
// setState merges like React's and asks Vue to re-render through __bump.
export class DCLogic {
  constructor() {
    this.state = {}
    this.props = {}
  }

  setState(next) {
    const n = typeof next === 'function' ? next(this.state, this.props) : next
    this.state = Object.assign({}, this.state, n)
    if (this.__bump) this.__bump()
  }

  forceUpdate() {
    if (this.__bump) this.__bump()
  }
}
