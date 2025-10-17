'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { User, Target, Tag, Download, Plus, Trash2, Check } from 'lucide-react';
import { defaultCategories, mockGoals } from '@/lib/data';
import { FinancialGoal } from '@/lib/types';

export default function SettingsPage() {
  const [goals, setGoals] = useState<FinancialGoal[]>(mockGoals);
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [goalFormData, setGoalFormData] = useState({
    name: '',
    targetAmount: '',
    currentAmount: '',
    deadline: ''
  });

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newGoal: FinancialGoal = {
      id: Date.now().toString(),
      name: goalFormData.name,
      targetAmount: parseFloat(goalFormData.targetAmount),
      currentAmount: parseFloat(goalFormData.currentAmount) || 0,
      deadline: new Date(goalFormData.deadline)
    };

    setGoals([...goals, newGoal]);
    setShowGoalForm(false);
    setGoalFormData({
      name: '',
      targetAmount: '',
      currentAmount: '',
      deadline: ''
    });
  };

  const handleExportData = () => {
    const data = {
      goals,
      categories: defaultCategories,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'budgetflow-data.json';
    a.click();
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your profile and preferences</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Tabs defaultValue="profile">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">
              <User className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="goals">
              <Target className="w-4 h-4 mr-2" />
              Goals
            </TabsTrigger>
            <TabsTrigger value="categories">
              <Tag className="w-4 h-4 mr-2" />
              Categories
            </TabsTrigger>
            <TabsTrigger value="data">
              <Download className="w-4 h-4 mr-2" />
              Data
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Preferred Currency</Label>
                  <Input id="currency" value="USD ($)" readOnly />
                </div>
                <Button>Save Changes</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Budget Alerts</p>
                    <p className="text-sm text-gray-600">Get notified when you exceed your budget</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Monthly Reports</p>
                    <p className="text-sm text-gray-600">Receive monthly financial summaries</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Goal Milestones</p>
                    <p className="text-sm text-gray-600">Get updates on goal progress</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="goals" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Financial Goals</h2>
                <p className="text-sm text-gray-600">Track your savings targets and milestones</p>
              </div>
              <Button onClick={() => setShowGoalForm(!showGoalForm)}>
                {showGoalForm ? <Trash2 className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                {showGoalForm ? 'Cancel' : 'Add Goal'}
              </Button>
            </div>

            {showGoalForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>New Financial Goal</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleGoalSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="goalName">Goal Name</Label>
                          <Input
                            id="goalName"
                            placeholder="e.g., Emergency Fund"
                            value={goalFormData.name}
                            onChange={(e) => setGoalFormData({ ...goalFormData, name: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="targetAmount">Target Amount</Label>
                          <Input
                            id="targetAmount"
                            type="number"
                            step="0.01"
                            placeholder="10000.00"
                            value={goalFormData.targetAmount}
                            onChange={(e) => setGoalFormData({ ...goalFormData, targetAmount: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="currentAmount">Current Amount</Label>
                          <Input
                            id="currentAmount"
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={goalFormData.currentAmount}
                            onChange={(e) => setGoalFormData({ ...goalFormData, currentAmount: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="deadline">Target Date</Label>
                          <Input
                            id="deadline"
                            type="date"
                            value={goalFormData.deadline}
                            onChange={(e) => setGoalFormData({ ...goalFormData, deadline: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <Button type="submit">
                          <Check className="w-4 h-4 mr-2" />
                          Create Goal
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {goals.map((goal, index) => {
                const percentage = (goal.currentAmount / goal.targetAmount) * 100;
                const daysLeft = Math.ceil((goal.deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                
                return (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <span>{goal.name}</span>
                          <Target className="w-5 h-5 text-teal-600" />
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm text-gray-600">Current</p>
                            <p className="text-xl font-bold text-gray-900">
                              ${goal.currentAmount.toLocaleString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Target</p>
                            <p className="text-xl font-bold text-gray-900">
                              ${goal.targetAmount.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-gray-600">Progress</span>
                            <span className="text-sm font-medium text-teal-600">
                              {percentage.toFixed(1)}%
                            </span>
                          </div>
                          <Progress value={percentage} className="h-3" />
                        </div>

                        <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
                          <span className="text-sm text-teal-600">
                            {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}
                          </span>
                          <span className="text-sm font-semibold text-teal-600">
                            ${(goal.targetAmount - goal.currentAmount).toLocaleString()} to go
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Income Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {defaultCategories.filter(c => c.type === 'income').map((category, index) => (
                    <motion.div
                      key={category.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-teal-300 transition-colors"
                    >
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="font-medium text-gray-900">{category.name}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Expense Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {defaultCategories.filter(c => c.type === 'expense').map((category, index) => (
                    <motion.div
                      key={category.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-teal-300 transition-colors"
                    >
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="font-medium text-gray-900">{category.name}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Export Your Data</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">
                  Download all your financial data including transactions, budgets, and goals.
                  Your data will be exported in JSON format.
                </p>
                <Button onClick={handleExportData}>
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Privacy & Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-gray-600">Add an extra layer of security</p>
                  </div>
                  <Button variant="outline">Enable</Button>
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium">Data Encryption</p>
                    <p className="text-sm text-gray-600">Your data is encrypted at rest</p>
                  </div>
                  <span className="text-sm text-emerald-600 font-medium">Enabled</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
