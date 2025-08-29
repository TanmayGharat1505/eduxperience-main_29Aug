import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface RequirementEditModalProps {
  requirement: any;
  onClose: () => void;
  onUpdate: () => void;
}

export function RequirementEditModal({ requirement, onClose, onUpdate }: RequirementEditModalProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    subject: '',
    description: '',
    urgency: '',
    budgetRange: '',
    location: '',
    preferredTeachingMode: '',
    preferredTime: '',
    preferredGender: '',
    experienceLevel: '',
    classLevel: '',
    board: '',
    examPreparation: '',
    skillLevel: '',
    ageGroup: '',
    specificTopics: '',
    learningGoals: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (requirement) {
      setFormData({
        subject: requirement.subject || '',
        description: requirement.description || '',
        urgency: requirement.urgency || '',
        budgetRange: requirement.budget_range || '',
        location: requirement.location || '',
        preferredTeachingMode: requirement.preferred_teaching_mode || '',
        preferredTime: requirement.preferred_time || '',
        preferredGender: requirement.preferred_gender || '',
        experienceLevel: requirement.experience_level || '',
        classLevel: requirement.class_level || '',
        board: requirement.board || '',
        examPreparation: requirement.exam_preparation || '',
        skillLevel: requirement.skill_level || '',
        ageGroup: requirement.age_group || '',
        specificTopics: requirement.specific_topics || '',
        learningGoals: requirement.learning_goals || ''
      });
    }
  }, [requirement]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from('requirements')
        .update({
          subject: formData.subject,
          description: formData.description,
          urgency: formData.urgency,
          budget_range: formData.budgetRange,
          location: formData.location,
          preferred_teaching_mode: formData.preferredTeachingMode,
          preferred_time: formData.preferredTime,
          preferred_gender: formData.preferredGender,
          experience_level: formData.experienceLevel,
          class_level: formData.classLevel,
          board: formData.board,
          exam_preparation: formData.examPreparation,
          skill_level: formData.skillLevel,
          age_group: formData.ageGroup,
          specific_topics: formData.specificTopics,
          learning_goals: formData.learningGoals,
          updated_at: new Date().toISOString()
        })
        .eq('id', requirement.id);

      if (error) {
        throw error;
      }

      toast({
        title: "Success",
        description: "Requirement updated successfully",
      });

      onUpdate();
    } catch (error: any) {
      console.error('Error updating requirement:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to update requirement",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Requirement</DialogTitle>
          <DialogDescription>
            Update your requirement details below
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject *</Label>
              <Input
                id="subject"
                value={formData.subject}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                placeholder="e.g., Mathematics, English"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="urgency">Urgency *</Label>
              <Select value={formData.urgency} onValueChange={(value) => handleInputChange('urgency', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select urgency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe your learning needs..."
              rows={3}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="budgetRange">Budget Range *</Label>
              <Select value={formData.budgetRange} onValueChange={(value) => handleInputChange('budgetRange', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-500">₹0 - ₹500</SelectItem>
                  <SelectItem value="500-1000">₹500 - ₹1000</SelectItem>
                  <SelectItem value="1000-2000">₹1000 - ₹2000</SelectItem>
                  <SelectItem value="2000-5000">₹2000 - ₹5000</SelectItem>
                  <SelectItem value="5000+">₹5000+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                placeholder="City, Area"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="preferredTeachingMode">Teaching Mode</Label>
              <Select value={formData.preferredTeachingMode} onValueChange={(value) => handleInputChange('preferredTeachingMode', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="preferredTime">Preferred Time</Label>
              <Select value={formData.preferredTime} onValueChange={(value) => handleInputChange('preferredTime', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning</SelectItem>
                  <SelectItem value="afternoon">Afternoon</SelectItem>
                  <SelectItem value="evening">Evening</SelectItem>
                  <SelectItem value="weekends">Weekends</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="classLevel">Class Level</Label>
              <Input
                id="classLevel"
                value={formData.classLevel}
                onChange={(e) => handleInputChange('classLevel', e.target.value)}
                placeholder="e.g., Class 10, 12th"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="board">Board</Label>
              <Input
                id="board"
                value={formData.board}
                onChange={(e) => handleInputChange('board', e.target.value)}
                placeholder="e.g., CBSE, ICSE, State Board"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="specificTopics">Specific Topics</Label>
            <Textarea
              id="specificTopics"
              value={formData.specificTopics}
              onChange={(e) => handleInputChange('specificTopics', e.target.value)}
              placeholder="Any specific topics or chapters you want to focus on..."
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="learningGoals">Learning Goals</Label>
            <Textarea
              id="learningGoals"
              value={formData.learningGoals}
              onChange={(e) => handleInputChange('learningGoals', e.target.value)}
              placeholder="What do you want to achieve through tutoring?"
              rows={2}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Requirement"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
