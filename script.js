// 初始化滑块值显示
        document.querySelectorAll('input[type="range"]').forEach(slider => {
            const valueDisplay = document.getElementById(slider.id + 'Value');
            valueDisplay.textContent = slider.value;
            
            slider.addEventListener('input', function() {
                valueDisplay.textContent = this.value;
            });
        });
        
        // 资产重要性输入框限制
        document.querySelectorAll('.asset-input').forEach(input => {
            input.addEventListener('change', function() {
                let value = parseInt(this.value);
                if (value < 1) this.value = 1;
                if (value > 5) this.value = 5;
            });
        });
        
        // 计算按钮点击事件
        document.getElementById('calculateBtn').addEventListener('click', function() {
            calculateRisk();
        });
        
        // 风险评估计算函数
        function calculateRisk() {
            // 获取输入值
            const bizImportance = parseInt(document.getElementById('bizImportance').value);
            const confidentiality = parseInt(document.getElementById('confidentialityInput').value);
            const integrity = parseInt(document.getElementById('integrityInput').value);
            const availability = parseInt(document.getElementById('availabilityInput').value);
            const threatLikelihood = parseInt(document.getElementById('threatLikelihood').value);
            const vulnerabilitySeverity = parseInt(document.getElementById('vulnerabilitySeverity').value);
            const exploitability = parseInt(document.getElementById('exploitability').value);
            
            // 计算步骤1: 资产的重要性 Ia(B,A)
            const step1Part = (1/3 * Math.pow(2, confidentiality)) + 
                             (1/3 * Math.pow(2, integrity)) + 
                             (1/3 * Math.pow(2, availability));
            const assetImportance = Math.round(
                Math.sqrt(Math.log2(step1Part) * bizImportance)
            );
            
            // 计算步骤2: 威胁可能性 Lt(B,T)
            const threatLikelihoodCalc = Math.round(
                Math.sqrt(bizImportance * threatLikelihood)
            );
            
            // 计算步骤3: 安全事件发生的可能性 L(Lt,Lv)
            const incidentLikelihood = Math.round(
                Math.sqrt(threatLikelihoodCalc * exploitability)
            );
            
            // 计算步骤4: 安全事件造成的损失 F(Ia,Iv)
            const incidentLoss = Math.round(
                Math.sqrt(assetImportance * vulnerabilitySeverity)
            );
            
            // 计算步骤5: 资产风险值 R(L,F)
            const riskValue = Math.round(
                Math.sqrt(incidentLikelihood * incidentLoss)
            );
            
            // 确定风险等级
            let riskLevel = "";
            let riskLevelClass = "";
            if (riskValue === 1) {
                riskLevel = "1级";
                riskLevelClass = "level-1";
            } else if (riskValue === 2) {
                riskLevel = "2级";
                riskLevelClass = "level-2";
            } else if (riskValue === 3) {
                riskLevel = "3级";
                riskLevelClass = "level-3";
            } else if (riskValue === 4) {
                riskLevel = "4级";
                riskLevelClass = "level-4";
            } else if (riskValue === 5) {
                riskLevel = "5级";
                riskLevelClass = "level-5";
            }
            
            // 更新结果显示
            document.getElementById('assetImportanceResult').textContent = assetImportance;
            document.getElementById('threatLikelihoodResult').textContent = threatLikelihoodCalc;
            document.getElementById('incidentLikelihoodResult').textContent = incidentLikelihood;
            document.getElementById('incidentLossResult').textContent = incidentLoss;
            document.getElementById('riskValueResult').textContent = riskValue;
            
            const riskLevelBadge = document.getElementById('riskLevelBadge');
            riskLevelBadge.textContent = riskLevel;
            riskLevelBadge.className = "risk-level " + riskLevelClass;
            
            // 更新计算步骤详情
            document.getElementById('step1Formula').textContent = 
                `Ia(B,A) = ROUND(SQRT(LOG2((1/3*2^${confidentiality}) + (1/3*2^${integrity}) + (1/3*2^${availability})) * ${bizImportance}), 0) = ${assetImportance}`;
                
            document.getElementById('step2Formula').textContent = 
                `Lt(B,T) = ROUND(SQRT(${bizImportance} * ${threatLikelihood}), 0) = ${threatLikelihoodCalc}`;
                
            document.getElementById('step3Formula').textContent = 
                `L(Lt,Lv) = ROUND(SQRT(${threatLikelihoodCalc} * ${exploitability}), 0) = ${incidentLikelihood}`;
                
            document.getElementById('step4Formula').textContent = 
                `F(Ia,Iv) = ROUND(SQRT(${assetImportance} * ${vulnerabilitySeverity}), 0) = ${incidentLoss}`;
                
            document.getElementById('step5Formula').textContent = 
                `R(L,F) = ROUND(SQRT(${incidentLikelihood} * ${incidentLoss}), 0) = ${riskValue}`;
        }
        
        // 初始化计算
        calculateRisk();