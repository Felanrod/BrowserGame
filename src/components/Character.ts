interface SecStat {
  name: string
  primeStat: string
  primeStatMod: number
  luckMod: number
  modifier: number
  tempMod: number
  value: number
}

export class Character {
  charName: string
  charClass: string
  charLevel: number
  charExp: number[]
  charStats: Record<string, number>
  secStats: SecStat[]
  isItTrue: boolean

  constructor(charName: string) {
    this.charName = charName
    this.charClass = this.rollClass()
    this.charLevel = 1
    this.charExp = [0, 10]
    this.charStats = this.rollStats()
    this.secStats = this.setSecStats(this.charStats, this.charClass)
    this.isItTrue = this.isItTrulyTrue()
  }

  sum(accumulator: number, currentValue: number): number {
    return accumulator + currentValue
  }

  rollStats(): Record<string, number> {
    const numOfStats = 6
    const numOfStatRolls = 4
    const dieSides = 6

    const statNames: string[] = ['Strength', 'Agility', 'Stamina', 'Intellect', 'Charisma', 'Luck']
    const statsHolder: number[] = []

    for (let i = 0; i < numOfStats; i++) {
      const rolls = []
      const initialValue = 0
      for (let j = 0; j < numOfStatRolls; j++) {
        rolls.push(Math.floor(Math.random() * dieSides) + 1)
        //console.log(rolls)
      }
      rolls.splice(rolls.indexOf(Math.min(...rolls)), 1)
      statsHolder.push(rolls.reduce(this.sum, initialValue))
      //console.log(statsHolder)
    }
    const stats: Record<string, number> = {}
    statNames.forEach((statName: string, i: number) => {
      stats[statName] = statsHolder[i] as number
    })
    return stats
  }
  isItTrulyTrue() {
    let trueOrFalse: boolean = true
    const trueNum: number = Math.floor(Math.random() * 2) + 1
    if (trueNum === 1) {
      trueOrFalse = !trueOrFalse
    }
    return trueOrFalse
  }
  rollClass(): string {
    const classList: string[] = ['Warrior', 'Wizard', 'Cleric', 'Rogue']
    const charClass: string = classList[Math.floor(Math.random() * classList.length)] as string
    return charClass
  }
  setSecStats(primeStats: Record<string, number>, charClass: string): SecStat[] {
    const secStatNames: string[] = [
      'Attack Power',
      'Hit Chance',
      'Crit Chance',
      'Dodge',
      'Speed',
      'Health',
      'Defense',
      'Spell Power',
      'Spell Hit',
      'Spell Resist',
      'Speech',
    ]
    const secStats: SecStat[] = []

    if (
      primeStats['Strength'] != null &&
      primeStats['Agility'] != null &&
      primeStats['Stamina'] != null &&
      primeStats['Intellect'] != null &&
      primeStats['Charisma'] != null &&
      primeStats['Luck'] != null
    ) {
      for (let i = 0; i < secStatNames.length; i++) {
        //const secStatName: string = secStatNames[i] as string
        const secStatMod: number = 0
        const secStatTempMod: number = 0
        let secStatValue: number = 0
        let secStatPrimeStat: string
        let secStatPrimeStatMod: number = 0
        let secStatLuckMod: number = 0
        if (secStatNames[i] == 'Attack Power') {
          if (charClass == 'Warrior') {
            secStatPrimeStat = 'Strength'
          } else if (charClass == 'Wizard') {
            secStatPrimeStat = 'Intellect'
          } else if (charClass == 'Cleric') {
            secStatPrimeStat = 'Intellect'
          } else if (charClass == 'Rogue') {
            secStatPrimeStat = 'Agility'
          } else {
            secStatPrimeStat = 'Strength'
          }
          secStatPrimeStatMod = 0.1
          secStatLuckMod = 0.05
        } else if (secStatNames[i] == 'Hit Chance') {
          secStatPrimeStat = 'Strength'
          secStatPrimeStatMod = 0.1
          secStatLuckMod = 0.05
        } else if (secStatNames[i] == 'Crit Chance') {
          secStatPrimeStat = 'Agility'
          secStatPrimeStatMod = 0.1
          secStatLuckMod = 0.05
        } else if (secStatNames[i] == 'Dodge') {
          secStatPrimeStat = 'Agility'
          secStatPrimeStatMod = 0.1
          secStatLuckMod = 0.05
        } else if (secStatNames[i] == 'Speed') {
          secStatPrimeStat = 'Agility'
          secStatPrimeStatMod = 0.1
          secStatLuckMod = 0.05
        } else if (secStatNames[i] == 'Health') {
          secStatPrimeStat = 'Stamina'
          secStatPrimeStatMod = 5
          secStatLuckMod = 0
        } else if (secStatNames[i] == 'Defense') {
          secStatPrimeStat = 'Stamina'
          secStatPrimeStatMod = 0.5
          secStatLuckMod = 0
        } else if (secStatNames[i] == 'Spell Power') {
          secStatPrimeStat = 'Intellect'
          secStatPrimeStatMod = 0.1
          secStatLuckMod = 0.05
        } else if (secStatNames[i] == 'Spell Hit') {
          secStatPrimeStat = 'Intellect'
          secStatPrimeStatMod = 0.1
          secStatLuckMod = 0.05
        } else if (secStatNames[i] == 'Spell Resist') {
          secStatPrimeStat = 'Charisma'
          secStatPrimeStatMod = 0.1
          secStatLuckMod = 0.05
        } else if (secStatNames[i] == 'Speech') {
          secStatPrimeStat = 'Charisma'
          secStatPrimeStatMod = 0.1
          secStatLuckMod = 0.05
        } else {
          secStatPrimeStat = 'Strength'
          secStatPrimeStatMod = 0.01
          secStatLuckMod = 0.01
        }
        secStatValue =
          (primeStats[secStatPrimeStat] as number) * secStatPrimeStatMod +
          (primeStats['Luck'] as number) * secStatLuckMod
        const secStat: SecStat = {
          name: secStatNames[i] as string,
          primeStat: secStatPrimeStat,
          primeStatMod: secStatPrimeStatMod,
          luckMod: secStatLuckMod,
          modifier: secStatMod,
          tempMod: secStatTempMod,
          value: secStatValue,
        }
        secStats.push(secStat)
      }
    }
    console.log(JSON.stringify(secStats, null, 2))
    return secStats
  }
  leveledUp(charLevel: number): void {
    const statNames: string[] = ['Strength', 'Agility', 'Stamina', 'Intellect', 'Charisma', 'Luck']
    if (charLevel % 5 == 0) {
      const randomPrimeStat = Math.floor(Math.random() * statNames.length)
      this.updatePrimeStat(statNames[randomPrimeStat] as string, 1)
      console.log('You got a point in ' + statNames[randomPrimeStat])
    } else {
      const randomSecStatPerc = Math.floor(Math.random() * 100)
      let randomSecStatMod: number
      if (randomSecStatPerc < 66) {
        randomSecStatMod = 0.05
      } else if (randomSecStatPerc < 96) {
        randomSecStatMod = 0.1
      } else {
        randomSecStatMod = 0.15
      }
      const randomSecStat = Math.floor(Math.random() * this.secStats.length)
      this.updateSecStat(this.secStats[randomSecStat]?.name as string, randomSecStatMod)
      console.log(
        'You got a ' +
          randomSecStatMod +
          ' increase to ' +
          this.secStats[randomSecStat]?.name +
          '.',
      )
    }
    console.log(JSON.stringify(this.secStats, null, 2))
  }
  levelUpDelay = (ms: number): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }
  async increaseEXP(expGained: number): Promise<void> {
    let expDiff: number
    while (expGained > 0) {
      expDiff = (this.charExp[1] as number) - (this.charExp[0] as number)
      //console.log('Exp Gained is ' + expGained)
      //console.log('Exp Diff is ' + expDiff)
      if (expGained >= expDiff) {
        ;(this.charExp[0] as number) += expDiff
        expGained -= expDiff
        await this.levelUpDelay(1500)
        this.charLevel++
        console.log('You Leveled up')
        this.leveledUp(this.charLevel)
        this.charExp[0] = 0
        this.charExp[1] = Math.round((this.charExp[1] as number) * 1.3)
        await this.levelUpDelay(750)
      } else {
        ;(this.charExp[0] as number) += expGained
        expGained = 0
        //console.log("You Didn't Level")
      }
    }
  }
  updateSecStat(secStatName: string, secStatMod: number = 0, secStatTempMod: number = 0): void {
    if (this.charStats) {
      if (this.secStats) {
        const secStat: SecStat = this.secStats.find((item) => item.name === secStatName) as SecStat
        if (secStat) {
          const luckModValue = (this.charStats['Luck'] as number) * secStat.luckMod
          secStat.modifier += secStatMod
          secStat.tempMod += secStatTempMod
          secStat.value =
            (this.charStats[secStat.primeStat] as number) * secStat.primeStatMod +
            secStat.modifier +
            secStat.tempMod +
            luckModValue
          //this.secStats = this.secStats.map((secStat0) => secStat0.name === secStatName ? { ...secStat0, modifier: secStatMod, tempMod: secStatTempMod, value: secStat.value} : secStat0)
        }
      }
    }
    // for (let i = 0; i < this.secStats.length; i++) {
    //   if (this.secStats[i]) {
    //     if (this.secStats[i]?.name == secStatName) {
    //       const secStat: SecStat = this.secStats[i] as SecStat
    //       secStat.modifier = secStatMod
    //       secStat.tempMod = secStatTempMod
    //       //this.secStats[i].modifier = secStatMod
    //     }
    //   }
    // }
  }
  updateSecStats(): void {
    if (this.secStats) {
      for (let i = 0; i < this.secStats.length; i++) {
        if (this.secStats[i]) {
          const secStat = this.secStats[i] as SecStat
          const secStatName = secStat.name
          //const secStatPrimeStat = secStat.primeStat
          //const secStatLuckMod = secStat.luckMod
          const secStatMod = secStat.modifier
          const secStatTempMod = secStat.tempMod
          //let secStatValue: number
          this.updateSecStat(secStatName, secStatMod, secStatTempMod)
          // if (this.charStats[secStatPrimeStat]) {
          //   if (secStat.primeStat) {
          //     if (secStatName == 'Attack Power') {
          //       secStatValue = this.charStats[secStatPrimeStat] * 0.1
          //     }
          //   }
          // }
        }
      }
    }
  }
  updatePrimeStat(statName: string, statValue: number): void {
    if (this.charStats[statName] != null) {
      this.charStats[statName] += statValue
      this.updateSecStats()
    }
  }
}
