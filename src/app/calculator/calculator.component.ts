import { Component } from '@angular/core';

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.scss']
})
export class CalculatorComponent {

  display: string = '';
  expression: string = '';
  justCalculated: boolean = false;
  isNegative: boolean = false;

  memory: number = 0;
  memoryList: number[] = [];
  showMemoryPanel: boolean = false;
  selectedIndex: number | null = null;

  number(num: number) {
    if (this.justCalculated) {
      this.display = '';
      this.expression = '';
      this.isNegative = false;
      this.justCalculated = false;
    }
    this.display += num;
  }

  

  operator(op: string) {
  if (this.justCalculated) {
    this.justCalculated = false;
  }

  if (/[+\-*/]$/.test(this.display)) {
    this.display = this.display.slice(0, -1);
  }

  this.display += op;
}


  decimal() {
  const parts = this.display.split(/[+\-*/]/); 
  const lastPart = parts[parts.length - 1];

  if (!lastPart.includes('.')) {
    this.display += '.';
  }
}

  clear() {
    this.display = '';
    this.expression = '';
  }

  ce() {
    this.display = '';
  }

  delete() {
    this.display = this.display.slice(0, -1);
  }

  percent() {
    if (this.display) {
      this.display = (Number(this.display) / 100).toString();
    }
  }

  square() {
    if (this.display) {
      this.display = (Number(this.display) ** 2).toString();
      this.expression = '';
      this.justCalculated = true;
    }
  }

  toggleSign() {
if (!this.display) return;

  if (this.display.startsWith('-')) {
    
    const positiveValue = this.display.substring(1);
    this.display = positiveValue;

    this.isNegative = false;
    this.expression = '';
  } else {
    
    this.display = '-' + this.display;

    this.isNegative = true;
    this.expression = `negate(${this.display.substring(1)})`;
  }

}
calculate() {
  try {
    let exp = this.display;

    // exp = exp.replace(/×/g, '*').replace(/÷/g, '/');

    if (/[+\-*/.]$/.test(exp)) {
      exp = exp.slice(0, -1);
    }

    if (!exp) {
      this.display = '0';
      return;
    }

    this.display = eval(exp).toString();

    this.justCalculated = true;
    this.expression = '';

  } catch {
    this.display = 'Error';
  }
}
  

  mc() {
    this.memory = 0;
    this.memoryList = [];
    this.selectedIndex = null;
  }

  mr() {
    this.display = this.memory.toString();
    this.expression = '';
  }

  ms() {
    const value = Number(this.display || 0);
    this.memory = value;
    this.memoryList = [value];

  }

  mPlus() {
    const value = Number(this.display || 0);
    this.memory += value;
    this.memoryList = [this.memory];
  }

  mMinus() {
    const value = Number(this.display || 0);
    this.memory -= value;
    this.memoryList = [this.memory];
  }

  toggleMemoryPanel() {
    this.showMemoryPanel = !this.showMemoryPanel;
  }

  selectMemory(index: number) {
    this.selectedIndex = this.selectedIndex === index ? null : index;
    this.display = this.memoryList[index].toString();
    this.expression = '';
  }

  mPlusItem(index: number) {
    const value = Number(this.display || 0);
    this.memoryList[index] += value;
  }

  mMinusItem(index: number) {
    const value = Number(this.display || 0);
    this.memoryList[index] -= value;
  }

  deleteItem(index: number) {
    this.memoryList.splice(index, 1);
    this.selectedIndex = null;
  }

  clearAllMemory() {
    this.memoryList = [];
    this.selectedIndex = null;
  }
}